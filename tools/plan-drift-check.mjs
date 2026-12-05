#!/usr/bin/env node
/**
 * plan-drift-check.mjs
 *
 * Checks whether files changed in Git match the allowed file list
 * for a specific step in PLAN.md.
 *
 * Usage:
 *   node tools/plan-drift-check.mjs [--plan PLAN.md] [--step N] [--base main]
 *
 * Without --step, checks ALL changed files against the union of all steps.
 * With --step N, checks only against that step's allowed files.
 *
 * Exit codes:
 *   0 — no drift (all changes are within plan)
 *   1 — drift detected (files changed outside plan)
 *   2 — error (plan not found, parse failure, etc.)
 */

import { readFileSync } from "fs";
import { execSync } from "child_process";
import { resolve } from "path";

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { plan: "PLAN.md", step: null, base: "main" };
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--plan" && args[i + 1]) opts.plan = args[++i];
    else if (args[i] === "--step" && args[i + 1]) opts.step = parseInt(args[++i], 10);
    else if (args[i] === "--base" && args[i + 1]) opts.base = args[++i];
    else if (args[i] === "--help") {
      console.log("Usage: node tools/plan-drift-check.mjs [--plan PLAN.md] [--step N] [--base main]");
      process.exit(0);
    }
  }
  return opts;
}

function parsePlan(planPath) {
  let content;
  try {
    content = readFileSync(resolve(planPath), "utf-8");
  } catch {
    console.error(`❌ Plan file not found: ${planPath}`);
    process.exit(2);
  }

  const steps = [];
  let currentStep = null;
  let inFilesBlock = false;

  for (const line of content.split("\n")) {
    // Match step headers: ### Step 1: ... or ### Step 2: ...
    const stepMatch = line.match(/^###\s+Step\s+(\d+)/i);
    if (stepMatch) {
      if (currentStep) steps.push(currentStep);
      currentStep = { number: parseInt(stepMatch[1], 10), files: [] };
      inFilesBlock = false;
      continue;
    }

    // Detect "Files to edit:" or "Files to create:" sections
    if (/^\*\*Files to (edit|create):\*\*/i.test(line)) {
      inFilesBlock = true;
      continue;
    }

    // Detect end of files block (next bold header or blank line after content)
    if (inFilesBlock && /^\*\*/.test(line) && !/^\*\*Files to/i.test(line)) {
      inFilesBlock = false;
      continue;
    }

    // Collect file paths from list items: - `path/to/file`
    if (inFilesBlock && currentStep) {
      const fileMatch = line.match(/^-\s+`([^`]+)`/);
      if (fileMatch && fileMatch[1].toLowerCase() !== "none") {
        currentStep.files.push(fileMatch[1]);
      }
    }
  }
  if (currentStep) steps.push(currentStep);

  return steps;
}

function getChangedFiles(base) {
  try {
    // Files changed compared to base branch
    const diffOutput = execSync(`git diff --name-only ${base}...HEAD`, {
      encoding: "utf-8",
      stdio: ["pipe", "pipe", "pipe"],
    }).trim();

    // Also include uncommitted changes
    const statusOutput = execSync("git diff --name-only HEAD", {
      encoding: "utf-8",
      stdio: ["pipe", "pipe", "pipe"],
    }).trim();

    // Also include staged but uncommitted
    const stagedOutput = execSync("git diff --name-only --cached", {
      encoding: "utf-8",
      stdio: ["pipe", "pipe", "pipe"],
    }).trim();

    // Also include untracked files
    const untrackedOutput = execSync("git ls-files --others --exclude-standard", {
      encoding: "utf-8",
      stdio: ["pipe", "pipe", "pipe"],
    }).trim();

    const allFiles = new Set();
    for (const output of [diffOutput, statusOutput, stagedOutput, untrackedOutput]) {
      if (output) {
        for (const f of output.split("\n")) {
          if (f.trim()) allFiles.add(f.trim());
        }
      }
    }
    return [...allFiles];
  } catch (err) {
    console.error(`❌ Git error: ${err.message}`);
    process.exit(2);
  }
}

function main() {
  const opts = parseArgs();
  const steps = parsePlan(opts.plan);

  if (steps.length === 0) {
    console.error(`❌ No steps found in ${opts.plan}. Is it using the correct format?`);
    process.exit(2);
  }

  // Build allowed file set
  let allowedFiles;
  if (opts.step !== null) {
    const step = steps.find((s) => s.number === opts.step);
    if (!step) {
      console.error(`❌ Step ${opts.step} not found in plan.`);
      process.exit(2);
    }
    allowedFiles = new Set(step.files);
    console.log(`\n📋 Checking drift for Step ${opts.step}`);
  } else {
    allowedFiles = new Set(steps.flatMap((s) => s.files));
    console.log(`\n📋 Checking drift for ALL steps (${steps.length} steps found)`);
  }

  // Always allow plan file and meta files
  const metaFiles = new Set([
    opts.plan,
    "PLAN.md",
    "GEMINI.md",
    "PLAN_TEMPLATE.md",
    ".gitignore",
  ]);

  const changedFiles = getChangedFiles(opts.base);
  if (changedFiles.length === 0) {
    console.log("✅ No files changed. No drift possible.");
    process.exit(0);
  }

  console.log(`📁 Files changed: ${changedFiles.length}`);
  console.log(`📋 Files allowed by plan: ${allowedFiles.size}`);
  console.log("");

  const driftFiles = [];
  const okFiles = [];

  for (const file of changedFiles) {
    if (metaFiles.has(file)) continue; // skip meta files
    if (allowedFiles.has(file)) {
      okFiles.push(file);
    } else {
      driftFiles.push(file);
    }
  }

  if (okFiles.length > 0) {
    console.log("✅ Within plan:");
    for (const f of okFiles) console.log(`   ${f}`);
    console.log("");
  }

  if (driftFiles.length > 0) {
    console.log("🚨 DRIFT DETECTED — files changed OUTSIDE the plan:");
    for (const f of driftFiles) console.log(`   ⚠️  ${f}`);
    console.log("");
    console.log("Action required:");
    console.log("  1. Revert changes to these files, OR");
    console.log("  2. Get manager approval to add them to the plan.");
    console.log("");
    process.exit(1);
  } else {
    console.log("✅ No drift! All changes are within the plan.");
    process.exit(0);
  }
}

main();
