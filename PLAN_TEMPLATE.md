# Plan: {Feature/Task Name}

> **Created by:** Claude (Plan Manager)
> **Date:** {YYYY-MM-DD}
> **Target branch:** {branch-name}
> **Status:** 🔴 Not started | 🟡 In progress | 🟢 Complete

---

## Goal

{Ek do lines mein batao yeh plan kya achieve karega.}

## Pre-conditions

- [ ] Branch created: `{branch-name}`
- [ ] Dependencies already installed (koi naya package NAHI chahiye)
- [ ] Relevant files exist at expected paths

---

## Steps

### Step 1: {Short title}

**Files to edit:**
- `path/to/file1.dart`
- `path/to/file2.dart`

**Files to create:** _(agar koi nahi toh "None" likho)_
- None

**What to do:**
1. {Exact instruction line 1}
2. {Exact instruction line 2}
3. {Exact instruction line 3}

**Function/class names involved:**
- `ClassName.methodName()` in `path/to/file1.dart`

**Done criteria:**
- [ ] `file1.dart` has {specific change}
- [ ] `flutter test test/file1_test.dart` passes (ya relevant test command)
- [ ] No new warnings/errors in `flutter analyze` (ya relevant lint command)

**Commit:** `step-1: {description}`

---

### Step 2: {Short title}

**Files to edit:**
- `path/to/file3.dart`

**Files to create:**
- `path/to/new_file.dart`

**What to do:**
1. {Exact instruction}
2. {Exact instruction}

**Function/class names involved:**
- `NewClass()` in `path/to/new_file.dart`
- `ExistingClass.method()` in `path/to/file3.dart`

**Done criteria:**
- [ ] {specific verifiable condition}
- [ ] {test command and expected result}

**Commit:** `step-2: {description}`

---

### Step 3: {Short title}

**Files to edit:**
- `{paths}`

**Files to create:**
- None

**What to do:**
1. {Exact instruction}

**Function/class names involved:**
- `{names}`

**Done criteria:**
- [ ] {condition}

**Commit:** `step-3: {description}`

---

## Final Verification

Sab steps complete hone ke baad:

- [ ] `{full test suite command}` — sab tests pass
- [ ] `{lint/analyze command}` — no new errors
- [ ] No files changed outside of listed paths (run `node tools/plan-drift-check.mjs`)
- [ ] Har step ka commit hai with correct format
- [ ] PR ready for review

## Out of Scope (MAT KARO)

- {Explicitly batao kya NAHI karna hai}
- {Example: "Login page ka UI redesign nahi karna"}
- {Example: "State management library change nahi karni"}

## Notes for Gemini

- {Koi specific context jo Gemini ko chahiye}
- {Example: "Project uses Riverpod, Provider mat use karo"}
- {Example: "API base URL `.env` mein hai, hardcode mat karo"}
