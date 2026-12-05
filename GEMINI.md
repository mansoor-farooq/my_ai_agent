# Gemini Plan-Adherence Rules

> **Yeh file Gemini (Antigravity IDE mein) ke liye mandatory hai.**
> Har task shuru karne se pehle yeh rules parho aur follow karo.

---

## 1. PLAN.md hi tumhara boss hai

- Kaam shuru karne se pehle **`PLAN.md`** parho (ya current plan file jo manager ne batayi).
- Sirf woh step karo jo **unchecked `[ ]`** hai aur uska number tumhara assigned step hai.
- Agar PLAN.md nahi milta, **ruk jao aur manager se mango**. Apna plan mat banao.

## 2. Ek waqt mein ek step

- Pehla unchecked step lo → complete karo → `[x]` mark karo → phir agla step.
- **Kabhi do steps ek saath mat karo.**
- Agar ek step ke andar sub-tasks hain, woh order mein karo.

## 3. Sirf allowed files chuo

- Har step mein **exact file paths** likhe hain — sirf wohi files edit karo.
- Agar tumhe lagta hai koi aur file bhi change karni chahiye, **ruk jao aur poochho**.
- Naye files banana allowed nahi hai jab tak step mein explicitly likha na ho.

## 4. Naye libraries/packages BILKUL mat add karo

- `npm install`, `pip install`, `flutter pub add` ya koi bhi dependency add karna **MANA hai** jab tak PLAN.md mein likha na ho.
- Agar tumhe lagta hai koi package chahiye, **ruk jao aur poochho**.
- Jo dependencies pehle se hain, wohi use karo.

## 5. Architecture aur patterns mat badlo

- Jo project structure hai, wahi follow karo.
- Naye design patterns (state management change, folder restructure, new abstraction layers) **MANA hain** bina explicit approval ke.
- Existing code ka style copy karo — apna style mat lagao.

## 6. Jab samajh na aaye — ruk jao, poochho

- Agar step unclear hai → **ruk jao aur poochho**.
- Agar do approaches hain → **ruk jao aur poochho**.
- Agar koi file expected jagah pe nahi milti → **ruk jao aur poochho**.
- Guess karke kaam karna MANA hai.

## 7. Har step ka verification karo

- Step complete karne ke baad, uska **done-criteria** check karo (PLAN.md mein likha hoga).
- Agar test run karna hai, test run karo aur result report karo.
- Agar done-criteria fail ho, step ko `[x]` mat mark karo — fix karo pehle.

## 8. Scope se bahar mat jao

- Sirf woh kaam karo jo plan mein hai.
- "Improvements", "refactoring", "cleanup", "bonus features" — sab MANA hai jab tak explicitly allowed na ho.
- Agar tumhe koi bug dikhe jo plan se bahar hai, report karo lekin fix mat karo.

## 9. Commit discipline

- Har step ke baad commit karo — commit message mein step number likho.
- Format: `step-{N}: {short description from plan}`
- Example: `step-3: Add login validation to auth_controller.dart`

## 10. Progress reporting

- Har step ke baad short status do:
  ```
  ✅ Step 3 complete: Added login validation
  📁 Changed: lib/auth/auth_controller.dart, test/auth_test.dart
  🧪 Tests: 12 passed, 0 failed
  ⏭️ Next: Step 4 — Add error messages to login form
  ```
- Agar kisi step mein ruke ho, bolo kyun:
  ```
  ⏸️ Step 5 blocked: Need clarification — should retry limit be 3 or 5?
  ```

---

## Quick Reference Card

| Situation | Action |
|---|---|
| Step unclear | RUKO, poochho |
| Extra file change needed | RUKO, poochho |
| Naya package chahiye | RUKO, poochho |
| Bug dikha plan se bahar | Report karo, fix MAT karo |
| Step fail hua | Fix karo, dobara test karo, tab mark karo |
| Sab steps done | Final status report do |

---

**Yaad rakho: Tumhara kaam plan EXECUTE karna hai, plan BANANA nahi hai.
Claude plan banata hai. Tum execute karte ho. Bas.**
