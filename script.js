let monthlyBudget = Number(localStorage.getItem("budget")) || 0;
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const budgetInput = document.getElementById("budget-input");
const setBudgetBtn = document.getElementById("set-budget-btn");
const loadSampleBtn = document.getElementById("load-sample-btn");
const resetBtn = document.getElementById("reset-btn");
const expenseForm = document.getElementById("expense-form");

const totalBudgetEl = document.getElementById("total-budget");
const totalSpentEl = document.getElementById("total-spent");
const remainingBalanceEl = document.getElementById("remaining-balance");
const alertBox = document.getElementById("alert-box");
const categoryBreakdownEl = document.getElementById("category-breakdown");
const expenseListEl = document.getElementById("expense-list");

const studentNameInput = document.getElementById("student-name-input");
const saveNameBtn = document.getElementById("save-name-btn");
const welcomeMsg = document.getElementById("welcome-msg");

function saveData() {
  localStorage.setItem("budget", monthlyBudget);
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function loadProfile() {
  const savedName = localStorage.getItem("studentName");
  if (savedName) {
    welcomeMsg.textContent = `Welcome back, ${savedName}! Track your monthly allowance and daily expenses.`;
    studentNameInput.value = savedName;
  }
}

saveNameBtn.addEventListener("click", () => {
  const name = studentNameInput.value.trim();
  if (name) {
    localStorage.setItem("studentName", name);
    loadProfile();
  }
});

function render() {
  const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
  const remaining = monthlyBudget - totalSpent;

  totalBudgetEl.textContent = `₹${monthlyBudget.toLocaleString("en-IN")}`;
  totalSpentEl.textContent = `₹${totalSpent.toLocaleString("en-IN")}`;
  remainingBalanceEl.textContent = `₹${remaining.toLocaleString("en-IN")}`;

  if (remaining < 0) {
    remainingBalanceEl.classList.add("negative");
  } else {
    remainingBalanceEl.classList.remove("negative");
  }

  // Budget Alerts
  alertBox.className = "alert hidden";
  if (monthlyBudget > 0) {
    const usageRatio = totalSpent / monthlyBudget;
    if (remaining < 0) {
      alertBox.textContent = `Alert: You have exceeded your monthly budget by ₹${Math.abs(remaining).toLocaleString("en-IN")}!`;
      alertBox.className = "alert danger";
    } else if (usageRatio >= 0.8) {
      alertBox.textContent = `Heads up: You have used ${(usageRatio * 100).toFixed(0)}% of your monthly budget.`;
      alertBox.className = "alert";
    }
  }

  // Category Breakdown
  if (expenses.length === 0) {
    categoryBreakdownEl.innerHTML = `<p class="empty-msg">No expenses recorded yet.</p>`;
  } else {
    const totalsByCat = {};
    expenses.forEach((e) => {
      totalsByCat[e.category] = (totalsByCat[e.category] || 0) + e.amount;
    });

    categoryBreakdownEl.innerHTML = Object.entries(totalsByCat)
      .map(([cat, amt]) => {
        const pct = totalSpent > 0 ? ((amt / totalSpent) * 100).toFixed(0) : 0;
        return `
          <div class="breakdown-item">
            <div class="breakdown-header">
              <span>${cat}</span>
              <span>₹${amt.toLocaleString("en-IN")} (${pct}%)</span>
            </div>
            <div class="progress-bg">
              <div class="progress-fill" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  // Expense Table
  if (expenses.length === 0) {
    expenseListEl.innerHTML = `<tr><td colspan="4" class="empty-msg">Add an expense or click "Load Sample Data" to start.</td></tr>`;
  } else {
    expenseListEl.innerHTML = expenses
      .map(
        (item, index) => `
        <tr>
          <td>${item.description}</td>
          <td>${item.category}</td>
          <td>₹${item.amount.toLocaleString("en-IN")}</td>
          <td><button class="delete-btn" onclick="deleteExpense(${index})">Delete</button></td>
        </tr>
      `
      )
      .join("");
  }
}

setBudgetBtn.addEventListener("click", () => {
  const val = Number(budgetInput.value);
  if (val >= 0) {
    monthlyBudget = val;
    saveData();
    render();
    budgetInput.value = "";
  }
});

expenseForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const description = document.getElementById("desc-input").value.trim();
  const amount = Number(document.getElementById("amount-input").value);
  const category = document.getElementById("category-input").value;

  if (description && amount > 0) {
    expenses.unshift({ description, amount, category });
    saveData();
    render();
    expenseForm.reset();
  }
});

window.deleteExpense = function (index) {
  expenses.splice(index, 1);
  saveData();
  render();
};

loadSampleBtn.addEventListener("click", () => {
  monthlyBudget = 5000;
  expenses = [
    { description: "Mess & Canteen Food", amount: 1450, category: "Food" },
    { description: "Bus Pass & Auto Commute", amount: 600, category: "Travel" },
    { description: "Textbooks & Lab Printouts", amount: 450, category: "Academics" },
    { description: "Mobile & Internet Recharge", amount: 300, category: "Utilities" },
    { description: "Weekend Snacks & Outing", amount: 550, category: "Leisure" },
  ];
  saveData();
  render();
});

resetBtn.addEventListener("click", () => {
  monthlyBudget = 0;
  expenses = [];
  saveData();
  render();
});

loadProfile();
render();