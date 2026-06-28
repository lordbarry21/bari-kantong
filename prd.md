## 1. Overview

Student Budget Tracker is a simple budgeting app for students who want to understand where their money goes without using a full financial suite. Many students receive money from parents, part-time work, scholarships, or side gigs, then spend it across student-life needs like food, transport, campus supplies, entertainment, kos bills, and tuition installments. The MVP helps them quickly record income and expenses, set monthly budgets per category, and see their remaining balance and spending breakdown at a glance. The value is speed and clarity: students should be able to start tracking in minutes and add expenses with minimal friction, so the app fits daily student habits instead of becoming another task. [Assumption] The first version will be a simple web app or PWA with local data storage and no account system. Success means students can consistently track their spending for a full month and clearly identify which categories use most of their money.

## 2. Scope Warning & MVP Boundary

This idea has several useful features, but the first version should stay small so students can start tracking money quickly. The MVP cuts advanced input, automation, accounts, and deeper reports so the app can validate the core habit: logging money in and out with student-specific categories.

MVP capabilities:

- **Add income entries** with amount, date, note, and source: allowance, part-time job salary, scholarship, freelance/side gigs, or other.
- **Add expense entries** in under 10 seconds with amount, date, note, and student-specific category such as food & snacks, transportation, campus needs, entertainment, kos bills, or tuition installments.
- **Set monthly budgets per expense category** and show a simple progress bar for each category with remaining amount.
- **Dashboard summary** showing current balance, total income this month, total expenses this month, and spending by category.
- **Basic visual breakdown** using a simple bar or pie chart for the current month’s expenses.

### Out of MVP:

- Voice input for adding expenses.
- Photo receipt scanning or OCR.
- Savings goals such as “save Rp 500.000 for a headset.”
- Weekly trend charts and end-of-month automated summaries.
- User accounts, sync across devices, or cloud backup.
- Notifications or warnings when approaching a budget limit.

## 3. MVP Requirements

### Functional

- [Must] Users can sign up, log in, and log out using email-based authentication so their budget data is tied to their account.  
- [Must] The app stores the primary data model: user, income entry, expense entry, category, monthly category budget, and savings balance summary.  
- [Must] Users can add an income entry with amount, source, date, and optional note.  
- [Must] Users can add an expense entry with amount, category, date, and optional note in under 10 seconds from the dashboard.  
- [Must] The app includes student-specific income sources: allowance, part-time job, scholarship, freelance or side gigs, and other.  
- [Must] The app includes student-specific expense categories: food and snacks, transportation, campus needs, entertainment, kos or boarding house bills, tuition installments, and other.  
- [Must] Users can set a monthly budget amount for each expense category.  
- [Must] The dashboard shows current month income, current month expenses, remaining balance, and spending per category.  
- [Must] Each budget category shows a visual progress bar with spent amount, budget amount, and remaining amount.  
- [Must] The app warns users when a category reaches or exceeds 80% of its monthly budget.  
- [Should] The dashboard includes a simple chart showing the current month expense breakdown by category.  

### Non-Functional

- [Must] The app must load the dashboard in under 2 seconds on a typical mobile connection after login.  
- [Must] The UI must be mobile-first and usable on small phone screens without horizontal scrolling.  
- [Must] Forms must be accessible by keyboard and include clear labels for all inputs.  
- [Must] User data must not be visible unless the user is authenticated.  
- [Should] The app should preserve entered form data if validation fails so users do not need to retype it.

## 4. MVP Core Features

**Quick Add Income and Expense**
- Behavior: User taps “Add”, selects Income or Expense, enters amount, chooses a student-specific category, adds optional note, and saves. Expense categories include Food & snacks, Transportation, Campus needs, Entertainment, Kos/boarding house bills, and Tuition installments. Income categories include Allowance, Part-time job, Scholarship, and Freelance/side gigs.
- States: Empty state shows “Add your first income or expense”; form state shows amount, category, date defaulted to today, and note; saved state returns user to dashboard with updated totals.
- User value: Lets students record money in under 10 seconds without dealing with complex finance fields.
- Failure: If amount is empty, zero, or not a number, show inline error. If local save fails, keep the form data on screen and show “Could not save. Try again.”

**Monthly Budget Per Category**
- Behavior: User opens Budget, selects a category, enters a monthly limit in Rp, and saves it for the current month. Budgets can be edited anytime.
- States: No budget state shows suggested empty category rows; active budget state shows limit, spent amount, and remaining amount; over-budget state highlights the row in red.
- User value: Helps students plan spending around real student costs like food, transport, kos, and campus needs.
- Failure: If budget amount is invalid, block save with inline error. If a category has no budget, expenses still save but the dashboard marks it as “No budget set.”

**Dashboard Balance Summary**
- Behavior: Dashboard shows total income, total expenses, and current balance for the selected month. Balance updates immediately after each saved transaction.
- States: First-use state shows zero totals and a prompt to add income; normal state shows three summary cards; negative balance state highlights the balance and shows “You spent more than your income this month.”
- User value: Gives students a fast answer to “How much money do I still have?”
- Failure: If stored data cannot load, show an error message with a “Reset local data” option. [Assumption] MVP stores data locally on the device.

**Category Spending Progress**
- Behavior: Dashboard lists expense categories with progress bars based on monthly budget usage. Each row shows category name, spent amount, budget amount, and percentage used.
- States: Under 80% shows normal progress; 80–99% shows warning state; 100% or more shows over-limit state; no expenses shows empty bars.
- User value: Makes it obvious when a student is close to overspending on food, transport, entertainment, or kos.
- Failure: If a budget is missing, show spent amount only and a “Set budget” shortcut instead of a progress percentage.

**Spending Breakdown Chart**
- Behavior: User sees a simple chart showing expense distribution by category for the selected month, plus a list ordered from highest to lowest spending.
- States: No expense state shows “No spending yet this month”; normal state shows chart and category totals; single-category state shows one full chart segment.
- User value: Helps students understand where their money goes without reading a long transaction history.
- Failure: If chart rendering fails, show the ordered category list as a fallback so the insight is still visible.

## 5. User Flow

The primary MVP journey gets a student from opening the app to seeing where their money is going this month.

1. The student opens the Student Budget Tracker and lands on a simple welcome screen explaining that they can track income, expenses, budgets, and remaining balance.

2. The student taps **Start Tracking** and selects the current month to create their first budget period.

3. The student adds their first income source by choosing a student-specific type such as allowance, part-time salary, scholarship, or freelance income.

4. The student enters the income amount, date, and optional note, then saves it to update their available monthly balance.

5. The student sets monthly budgets for key expense categories such as food & snacks, transportation, campus needs, entertainment, kos bills, and tuition installments.

6. The student taps **Add Expense** from the dashboard and chooses a category using large, quick-select buttons.

7. The student enters the expense amount, date, and optional note, then saves it in one short flow designed to take under 10 seconds.

8. The dashboard updates immediately to show current balance, total income, total expenses, and spending progress per category.

9. The student reviews the visual breakdown chart and progress bars to understand which category is using the most money.

10. The value moment happens when the student sees how much money is left for the month and which category is closest to its budget limit.

### Key edge paths

- **First-time empty state:** If no income, expenses, or budgets exist yet, the dashboard shows friendly prompts to add income first, set category budgets, or record the first expense.

- **Budget warning path:** If an expense makes a category approach or exceed its monthly budget, the app shows a clear warning on save and highlights that category on the dashboard.

- **Returning user path:** [Assumption] If data is stored locally, the student returns to the same month dashboard with their previous income, expenses, budgets, and charts already loaded.

## 6. Architecture

- **Client:** A React PWA is the full MVP app. It handles quick expense entry, income entry, monthly category budgets, dashboard totals, and charts in the browser.
- **API layer:** No backend API is needed for the MVP. All create, read, update, and delete actions run locally in the client to keep the app simple and fast.
- **Datastore:** Use `localStorage` for MVP persistence. Store JSON records for `income`, `expenses`, `categoryBudgets`, and basic app settings like selected month.
- **Third-party services:** None for MVP. Charts can use a lightweight frontend chart library. Accounts, Supabase sync, receipt scanning, and voice input are post-MVP.
- **Offline/mobile feel:** The PWA shell should support install-to-home-screen and basic offline use so students can add expenses quickly while on campus or commuting.

```mermaid
flowchart LR
  A[Student] --> B[React PWA]
  B --> C[Quick Entry]
  B --> D[Budget Planner]
  C --> E[Local Storage]
  D --> E
  E --> F[Dashboard]
  F --> G[Chart UI]
  B --> H[Browser APIs]
  H --> B
```

This architecture is intentionally small. The MVP should load quickly, require no account setup, and keep all budget data on the student’s device. If validation shows students want multi-device sync or login, the datastore can later move from `localStorage` to Supabase without changing the main user flows.

## 7. Database Schema

[Assumption] MVP can run with localStorage first, but the same schema can be used later in Supabase if accounts are added. Reports, charts, balance, and “spending per category” are calculated from income, expenses, and budgets rather than stored separately.

- **USER** — Stores the student account or local profile owner. Needed to keep data separate per student if accounts are enabled.
- **CATEGORY** — Stores student-specific income and expense categories, such as food, transportation, kos bills, allowance, or part-time job salary.
- **INCOME** — Stores money received by the student, including amount, source category, date, and optional note.
- **EXPENSE** — Stores money spent by the student, including amount, expense category, date, and optional note.
- **BUDGET** — Stores the planned monthly limit per expense category, used for progress bars and limit warnings.

```mermaid
erDiagram
  USER ||--o{ CATEGORY : owns
  USER ||--o{ INCOME : records
  USER ||--o{ EXPENSE : records
  USER ||--o{ BUDGET : sets
  CATEGORY ||--o{ INCOME : classifies
  CATEGORY ||--o{ EXPENSE : classifies
  CATEGORY ||--o{ BUDGET : limits

  USER {
    string id
    string email
    datetime created_at
  }

  CATEGORY {
    string id
    string user_id
    string name
    string type
    datetime created_at
  }

  INCOME {
    string id
    string user_id
    string category_id
    number amount
    date received_date
    string note
    datetime created_at
  }

  EXPENSE {
    string id
    string user_id
    string category_id
    number amount
    date spent_date
    string note
    datetime created_at
  }

  BUDGET {
    string id
    string user_id
    string category_id
    number monthly_limit
    string month
    datetime created_at
  }
```

## 8. API Endpoints

The MVP is local-only and does not require authentication, user accounts, or session tokens. Data is stored on the student’s device and is not synced across devices in the MVP. Amounts are stored in Indonesian Rupiah as integers.

| Method | Path | Purpose | Request Shape | Response Shape |
|---|---|---|---|---|
| `GET` | `/transactions` | List local income and expenses for the current month or selected month | Query: `?month=2026-06&type=expense&category=food` | `{ "transactions": [{ "id": "uuid", "type": "expense", "category": "Food & snacks", "amount": 25000, "note": "canteen", "date": "2026-06-24" }] }` |
| `GET` | `/transactions/{id}` | Get one local income or expense entry | Path param: `id` | `{ "transaction": { "id": "uuid", "type": "income", "category": "Allowance from parents", "amount": 500000, "note": "monthly", "date": "2026-06-01" } }` |
| `POST` | `/transactions` | Add quick local income or expense entry | `{ "type": "expense", "category": "Transportation", "amount": 18000, "note": "Grab to campus", "date": "2026-06-24" }` | `{ "transaction": { "id": "uuid", "type": "expense", "category": "Transportation", "amount": 18000, "note": "Grab to campus", "date": "2026-06-24" } }` |
| `PATCH` | `/transactions/{id}` | Update an existing local entry | `{ "amount": 20000, "note": "commuter + ojek" }` | `{ "transaction": { "id": "uuid", "type": "expense", "category": "Transportation", "amount": 20000, "note": "commuter + ojek", "date": "2026-06-24" } }` |
| `DELETE` | `/transactions/{id}` | Delete an incorrect local entry | Path param: `id` | `{ "deleted": true }` |
| `GET` | `/budgets` | List local monthly category budgets | Query: `?month=2026-06` | `{ "budgets": [{ "id": "uuid", "category": "Food & snacks", "limit": 800000, "spent": 480000, "remaining": 320000 }] }` |
| `PUT` | `/budgets/{category}` | Create or update a local monthly category budget | `{ "month": "2026-06", "limit": 800000 }` | `{ "budget": { "category": "Food & snacks", "month": "2026-06", "limit": 800000, "spent": 480000, "remaining": 320000 } }` |
| `GET` | `/dashboard` | Show local balance and spending breakdown for MVP dashboard | Query: `?month=2026-06` | `{ "incomeTotal": 2000000, "expenseTotal": 1250000, "balance": 750000, "byCategory": [{ "category": "Food & snacks", "spent": 480000, "budget": 800000 }] }` |

## 9. Acceptance Criteria & Build Plan

### Acceptance Criteria

- Given a first-time student user, when they open the app, then they can start using the budget tracker without creating an account. [Assumption]
- Given a user with no data yet, when they open the dashboard, then they see a zero balance, zero monthly spending, and an empty-state prompt to add income or expense.
- Given a user adding income, when they enter an amount, select an income source, and save, then the income is stored and the dashboard balance increases by that amount.
- Given a user adding an expense, when they enter an amount, select a student expense category, and save, then the expense is stored and the dashboard balance decreases by that amount.
- Given a user adds an expense with the category “Food & snacks,” when they return to the dashboard, then that amount appears under the Food & snacks monthly spending breakdown.
- Given a user sets a monthly budget for a category, when they view the dashboard, then the app shows a progress bar with spent amount, remaining amount, and percentage used.
- Given a category reaches at least 80% of its monthly budget, when the dashboard or category list is viewed, then the app shows an “approaching limit” warning for that category.
- Given a category spending exceeds its monthly budget, when the dashboard or category list is viewed, then the app shows an “over budget” warning for that category.
- Given a user has income, expenses, and category budgets saved, when they refresh the browser or close and reopen the app, then all saved data remains available from local storage. [Assumption]
- Given a user tries to save income, expense, or budget with an empty amount, zero amount, or negative amount, when they tap save, then the app blocks the save and shows a clear validation message.
- Given a user enters a valid amount but does not choose a category or income source, when they tap save, then the app blocks the save and asks them to select one.
- Given a user has no spending in the current month, when they view the spending chart, then the app shows an empty chart state instead of a broken or misleading chart.

### Build Plan

1. **Foundation & Data Model** — Build the React app shell, local storage persistence, student income sources, student expense categories, and monthly transaction structure.  
   **Validation checkpoint:** A user can add sample income and expenses, refresh the page, and see the same data.

2. **Quick Entry Flows** — Build simple add-income and add-expense forms with category/source selection, amount validation, date defaulting to today, and fast save behavior.  
   **Validation checkpoint:** A new expense can be added from the dashboard in under 10 seconds during manual testing.

3. **Budgets & Dashboard** — Add monthly category budgets, balance calculation, spending by category, progress bars, and warning states for approaching or exceeded limits.  
   **Validation checkpoint:** Test data correctly updates balance, category totals, remaining budget, and warning labels.

4. **Charts, Empty States & Polish** — Add the spending breakdown chart, clean empty states, basic responsive mobile layout, and final copy for student-focused categories.  
   **Validation checkpoint:** MVP can be used end-to-end on a phone-sized screen with no critical bugs in add, view, refresh, and validation flows.

## 10. Post-MVP / Future Ideas

- **Voice Expense Entry** — Deferred because accurate voice parsing adds complexity beyond the first version.
- **Photo Receipt Scanning** — Deferred because OCR needs testing across messy student receipts.
- **Savings Goals** — Deferred until basic income, expense, and budget tracking are validated.
- **Weekly Spending Trends** — Deferred because simple category breakdowns are enough for MVP learning.
- **End-of-Month Summary** — Deferred until users consistently log transactions for a full month.
- **Cloud Accounts and Sync** — Deferred because local storage is faster to launch and test.