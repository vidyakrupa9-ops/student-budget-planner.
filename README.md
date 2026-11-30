# Student Budget Planner — Team Eclipse

A lightweight FinTech web application built for students to set a monthly budget, categorize daily expenses, and track their remaining balance in real time.

## Features
- **Student Welcome Profile:** Save a student name for a personalized welcome banner.
- **Monthly Budget Setup:** Set and update monthly allowance targets.
- **Expense Categorization:** Log and group expenses across Food & Mess, Travel & Commute, Academics & Books, Leisure & Outings, and Recharge & Utilities.
- **Category Breakdown:** View spending totals, percentage shares, and progress bars by category.
- **Smart Budget Alerts:** Displays a warning at 80% budget usage and a danger alert if spending exceeds the budget.
- **One-Click Sample Data:** Pre-loaded sample student expenses for quick testing and live demos.
- **Local Persistence:** Automatically saves profile, budget, and expense data in browser `localStorage`.

## Tech Stack
- **HTML5** (`index.html`) — Structure and layout
- **CSS3** (`style.css`) — Responsive styling and visual feedback
- **Vanilla JavaScript** (`script.js`) — Profile storage, budget calculations, category grouping, alerts, and `localStorage`

## How to Run Locally
1. Open the `student-budget-planner` folder in **VS Code**.
2. Trust the workspace if prompted, then open `index.html` with **Live Server** (or double-click `index.html` to open it in a browser).

## Deployment (GitHub Pages)
1. Push `index.html`, `style.css`, `script.js`, and `README.md` to a public GitHub repository.
2. Go to **Settings → Pages**, set **Branch** to `main` and folder to `/ (root)`, and click **Save**.
3.