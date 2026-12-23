/* ==========================================================
   Discount calculator
   Discount amount   = original price x discount %
   Discounted price  = original price - discount amount
   Profit            = discounted price - cost (only when a cost is entered)
   Margin            = profit / discounted price
   ========================================================== */

const discountForm = document.getElementById('discountForm');
const originalInput = document.getElementById('originalPrice');
const percentInput = document.getElementById('discountPercent');
const costInput = document.getElementById('cost');
const errorBox = document.getElementById('discountError');
const profitLabel = document.getElementById('profitLabel');
const profitEl = document.getElementById('profit');

function show(id, text) {
    document.getElementById(id).textContent = text;
}

function showError(message) {
    errorBox.textContent = message;
    errorBox.hidden = false;
}

function calculate() {
    const original = parseFloat(originalInput.value);
    const percent = parseFloat(percentInput.value);
    const costText = costInput.value.trim();
    const cost = costText === '' ? null : parseFloat(costText);

    if (!(original >= 0)) return showError('Enter an original price of 0 or more.');
    if (!(percent >= 0 && percent <= 100)) return showError('Discount must be from 0 to 100.');
    if (cost !== null && !(cost >= 0)) return showError('Cost must be 0 or more. Leave it empty to skip profit.');

    errorBox.hidden = true;

    const discountAmount = original * (percent / 100);
    const discounted = original - discountAmount;

    show('discountedPrice', Store.peso(discounted));
    show('originalResult', Store.peso(original));
    show('discountAmount', Store.peso(discountAmount));

    // Without a cost there is no profit to show
    if (cost === null) {
        profitLabel.textContent = 'Profit';
        show('profit', '—');
        show('marginResult', '—');
        profitEl.classList.remove('is-positive', 'is-negative');
        return;
    }

    const profit = discounted - cost;
    const margin = discounted > 0 ? (profit / discounted) * 100 : 0;

    profitLabel.textContent = `Profit (cost ${Store.peso(cost)})`;
    show('profit', Store.peso(profit));
    show('marginResult', Store.percent(margin));

    profitEl.classList.toggle('is-positive', profit >= 0);
    profitEl.classList.toggle('is-negative', profit < 0);
}

discountForm.addEventListener('submit', (e) => {
    e.preventDefault();
    calculate();
});

calculate();
