const form = document.getElementById('transaction-form');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const typeInput = document.getElementById('type');
const transactionList = document.getElementById('transaction-list');
const totalIncomeElem = document.getElementById('total-income');
const totalExpenseElem = document.getElementById('total-expense');
const netBalanceElem = document.getElementById('net-balance');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

function updateUI() {
    transactionList.innerHTML = '';
    let income = 0;
    let expense = 0;

    transactions.forEach((txn, index) => {
        if (txn.type === 'income') {
            income += txn.amount;
        } else {
            expense += txn.amount;
        }

        const li = document.createElement('li');
        li.className = txn.type;
        li.innerHTML = `
            <span>${txn.description}</span>
            <span>${txn.type === 'income' ? '+' : '-'}৳${txn.amount.toFixed(2)}</span>
            <button onclick="deleteTransaction(${index})" style="background:#da3633; padding:2px 6px; font-size:12px;">X</button>
        `;
        transactionList.appendChild(li);
    });

    totalIncomeElem.textContent = `৳${income.toFixed(2)}`;
    totalExpenseElem.textContent = `৳${expense.toFixed(2)}`;
    netBalanceElem.textContent = `৳${(income - expense).toFixed(2)}`;

    localStorage.setItem('transactions', JSON.stringify(transactions));
}

form.addEventListener('submit', function (e) {
    e.preventDefault();
    const description = descriptionInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const type = typeInput.value;

    if (!description || isNaN(amount)) return;

    transactions.push({ description, amount, type });
    descriptionInput.value = '';
    amountInput.value = '';
    updateUI();
});

function deleteTransaction(index) {
    transactions.splice(index, 1);
    updateUI();
}

updateUI();