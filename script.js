const form = document.getElementById('expense-form');
const expenseList = document.getElementById('expense-list');
const totalDisplay = document.getElementById('total');

let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

function renderExpenses() {
    expenseList.innerHTML = '';
    let total = 0;
    expenses.forEach((expense, index) => {
        total += expense.amount;

        const row = document.createElement('tr');
        row.innerHTML = `
        <td data-label="Amount">₹${expense.amount}</td>
        <td data-label="Category">${expense.category}</td>
        <td data-label="Description">${expense.description}</td>
        <td data-label="Action">
            <button class="delete-btn" onclick="deleteExpense(${index})">Delete</button>
        </td>
        `;
        expenseList.appendChild(row);
        document.querySelector("table").style.display = "table";
    document.querySelectorAll("h2").forEach(h2 => {
        h2.style.display = "block";
    });
    document.getElementById("notavailable").style.display = "none";
    });
    totalDisplay.textContent = `₹${total}`;
}

function addExpense(e) {
    e.preventDefault();
    const amount = parseFloat(document.getElementById('amount').value);
    const category = document.getElementById('category').value;
    const description = document.getElementById('description').value;
    if (!amount || !category) return;
    const expense = { amount, category, description };
    expenses.push(expense);
    localStorage.setItem('expenses', JSON.stringify(expenses));
    form.reset();
    renderExpenses();
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  localStorage.setItem('expenses', JSON.stringify(expenses));
  if (expenses.length === 0) {
    document.querySelector("table").style.display = "none";
    document.getElementById("notavailable").style.display = "block";
    document.querySelectorAll("h2").forEach(h2 => {
        h2.style.display = "none";
    });
  }
  renderExpenses();
}

form.addEventListener('submit', addExpense);
document.addEventListener('DOMContentLoaded', renderExpenses);
