/* ==========================================================
   Calculator
   Total cost        = product cost x quantity + expenses
   Unit cost         = total cost / quantity
   Selling price     = unit cost / (1 - margin)
   so that profit divided by revenue equals the margin entered.
   ========================================================== */

const calcForm = document.getElementById('calcForm');
const nameInput = document.getElementById('productName');
const costInput = document.getElementById('cost');
const expensesInput = document.getElementById('expenses');
const qtyInput = document.getElementById('qty');
const marginInput = document.getElementById('margin');
const errorBox = document.getElementById('calcError');
const resultLabel = document.getElementById('resultLabel');
const profitEl = document.getElementById('profit');

function show(id, text) {
    document.getElementById(id).textContent = text;
}

function showError(message) {
    errorBox.textContent = message;
    errorBox.hidden = false;
}

function calculate() {
    // Show the product name in the result label, or a generic label if it's empty
    const name = nameInput.value.trim();
    resultLabel.textContent = name ? `Selling price for ${name}` : 'Selling price per item';

    const cost = parseFloat(costInput.value);
    const expenses = parseFloat(expensesInput.value);
    const qty = parseInt(qtyInput.value, 10);
    const margin = parseFloat(marginInput.value);

    if (!(cost >= 0)) return showError('Enter a product cost of 0 or more.');
    if (!(expenses >= 0)) return showError('Enter expenses of 0 or more.');
    if (!(qty >= 1)) return showError('Quantity must be at least 1.');
    if (!(margin >= 0 && margin < 100)) return showError('Profit margin must be from 0 to 99.9.');

    errorBox.hidden = true;

    const totalCost = cost * qty + expenses;
    const unitCost = totalCost / qty;
    const sellingPrice = unitCost / (1 - margin / 100);
    const revenue = sellingPrice * qty;
    const profit = revenue - totalCost;
    const actualMargin = revenue > 0 ? (profit / revenue) * 100 : 0;

    show('sellingPrice', Store.peso(sellingPrice));
    show('totalCost', Store.peso(totalCost));
    show('revenue', Store.peso(revenue));
    show('profit', Store.peso(profit));
    show('marginResult', Store.percent(actualMargin));

    profitEl.classList.toggle('is-positive', profit >= 0);
    profitEl.classList.toggle('is-negative', profit < 0);
}

function changeQty(next) {
    qtyInput.value = Math.max(1, next);
    calculate();
}

document.getElementById('qtyMinus').addEventListener('click', () => {
    changeQty((parseInt(qtyInput.value, 10) || 1) - 1);
});

document.getElementById('qtyPlus').addEventListener('click', () => {
    changeQty((parseInt(qtyInput.value, 10) || 0) + 1);
});

// Update the label as the name is typed, without recalculating
nameInput.addEventListener('input', () => {
    const name = nameInput.value.trim();
    resultLabel.textContent = name ? `Selling price for ${name}` : 'Selling price per item';
});

calcForm.addEventListener('submit', (e) => {
    e.preventDefault();
    calculate();
});

calculate();
