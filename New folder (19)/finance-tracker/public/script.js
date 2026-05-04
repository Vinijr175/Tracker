let transactions = [];

async function init() {
    const res = await fetch('/api/transactions');
    transactions = await res.json();
    updateValues();
}

async function addTransaction() {
    const text = document.getElementById('text').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const type = document.getElementById('type').value;

    if (text === '' || isNaN(amount)) return;

    
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

    transactions.push({ text, amount, type, date: dateStr });

    await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(transactions)
    });

    document.getElementById('text').value = '';
    document.getElementById('amount').value = '';
    updateValues();
}

function updateValues() {
    const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    
    document.getElementById('totalIncome').innerText = `₦${income.toFixed(2)}`;
    document.getElementById('totalExpenses').innerText = `₦${expenses.toFixed(2)}`;
    document.getElementById('totalBalance').innerText = `₦${(income - expenses).toFixed(2)}`;

    drawMyChart(income, expenses);
    renderList();
}

function renderList() {
    const list = document.getElementById('list');
    list.innerHTML = transactions.map(t => `
        <li>
            <div class="info">
                <span class="date">${t.date}</span>
                <strong>${t.text}</strong>
            </div>
            <span class="${t.type === 'income' ? 'plus' : 'minus'}">
                ${t.type === 'income' ? '+' : '-'}₦${t.amount.toFixed(2)}
            </span>
        </li>
    `).reverse().join(''); 
}

document.getElementById('addBtn').addEventListener('click', addTransaction);
init();