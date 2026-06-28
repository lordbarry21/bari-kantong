Here's the full build plan for  **Kantong** :

---

## 🏗️ Kantong — Full Build Plan

### Phase 1 · Foundation & Data Layer

**Goal:** App shell runs, data persists across refresh.

Tasks:

* Set up React project (Vite + Tailwind)
* Build localStorage service (save, load, clear)
* Define hardcoded student categories (income & expense)
* Define data structures for income, expense, budget, selected month
* Basic routing (Dashboard, Add Entry, Budget)

**Checkpoint:** Add sample income/expense → refresh → data still there.

---

### Phase 2 · Quick Entry Forms

**Goal:** Students can log money in and out fast.

Tasks:

* Add Income form (amount, source, date, note)
* Add Expense form (amount, category, date, note)
* Category quick-select buttons (large tap targets)
* Date defaults to today
* Input validation (empty, zero, negative amount)
* Form error messages inline

**Checkpoint:** New expense added from dashboard in under 10 seconds.

---

### Phase 3 · Dashboard & Balance

**Goal:** Students see their financial picture at a glance.

Tasks:

* Balance summary cards (income, expenses, remaining)
* Spending per category list
* Real-time update after each saved transaction
* Empty state (no data yet prompt)
* Negative balance warning state
* Month selector (switch between months)

**Checkpoint:** Balance and category totals update correctly after adding/editing entries.

---

### Phase 4 · Budget Planner & Progress

**Goal:** Students can set limits and see warnings.

Tasks:

* Budget setting page per expense category
* Monthly limit input per category
* Progress bar per category (spent / limit)
* Warning state at 80% usage (yellow)
* Over-budget state at 100%+ (red)
* "No budget set" fallback with shortcut to set one

**Checkpoint:** Budget warning appears correctly when category hits 80% and 100%.

---

### Phase 5 · Spending Chart

**Goal:** Visual breakdown of where money goes.

Tasks:

* Pie or bar chart by category (use Recharts or Chart.js)
* Category list sorted highest to lowest spending
* Empty chart state when no expenses yet
* Fallback to text list if chart fails to render

**Checkpoint:** Chart reflects real expense data, empty state shows correctly with no data.

---

### Phase 6 · Polish & Mobile UX

**Goal:** App feels smooth and usable on a phone.

Tasks:

* Mobile-first responsive layout (no horizontal scroll)
* Bottom navigation bar for Dashboard / Add / Budget
* Loading states and micro-feedback (save confirmation)
* Keyboard accessibility on all forms
* Form data preserved if validation fails
* PWA setup (manifest + service worker for install-to-home-screen)

**Checkpoint:** Full end-to-end flow works cleanly on a real phone screen.

---

### Phase 7 · Testing & Launch

**Goal:** No critical bugs, ready for real students to use.

Tasks:

* Test all acceptance criteria from PRD manually
* Fix edge cases (single category, very large amounts, month with no data)
* Write brief README
* Deploy to Vercel or Netlify (free)
* Share with 3–5 real students for early feedback

**Checkpoint:** All PRD acceptance criteria pass. App is live at a public URL.

---

**Total: 7 phases.** Each one is independently testable before moving to the next.
