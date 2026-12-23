/* ==========================================================
   Sales summary
   Sales are saved on this device under "sales". Each sale keeps
   the price and cost from the moment it was recorded, so editing
   a product later doesn't change past sales.
   ========================================================== */

const SALES_KEY = 'sales';
const PRODUCTS_KEY = 'products';
const DAY_MS = 24 * 60 * 60 * 1000;

// count = number of bars, unit = what one bar covers
const PERIODS = {
    daily: { count: 7, unit: 'day' },
    weekly: { count: 4, unit: 'week' },
    monthly: { count: 6, unit: 'month' }
};

let currentPeriod = 'daily';

const els = {
    totalSales: document.getElementById('totalSales'),
    totalProfit: document.getElementById('totalProfit'),
    changeNote: document.getElementById('changeNote'),
    topName: document.getElementById('topName'),
    topMeta: document.getElementById('topMeta'),
    bars: document.getElementById('bars'),
    chartHint: document.getElementById('chartHint'),
    saleForm: document.getElementById('saleForm'),
    productSelect: document.getElementById('productSelect'),
    noProducts: document.getElementById('noProducts'),
    saleQty: document.getElementById('saleQty'),
    saleDate: document.getElementById('saleDate'),
    saleError: document.getElementById('saleError'),
    saleSubmit: document.getElementById('saleSubmit'),
    recentList: document.getElementById('recentList'),
    recentEmpty: document.getElementById('recentEmpty')
};

function parseISO(text) {
    const [year, month, day] = text.split('-').map(Number);
    return new Date(year, month - 1, day);
}

function todayStart() {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

/* How far back a sale is, in the period's units.
   0 = today, this week or this month. 1 = the one before, and so on.
   Sales dated in the future come out negative and are ignored. */
function unitsAgo(sale, period) {
    const saleDate = parseISO(sale.date);

    if (period === 'monthly') {
        const today = todayStart();
        return (today.getFullYear() - saleDate.getFullYear()) * 12 + (today.getMonth() - saleDate.getMonth());
    }

    const days = Math.round((todayStart() - saleDate) / DAY_MS);
    return period === 'weekly' ? Math.floor(days / 7) : days;
}

/* Label under each bar. Index 0 is the oldest bar. */
function barLabel(index, period) {
    const ago = PERIODS[period].count - 1 - index;
    const today = todayStart();

    if (period === 'daily') {
        const day = new Date(today.getFullYear(), today.getMonth(), today.getDate() - ago);
        return day.toLocaleDateString('en-US', { weekday: 'short' });
    }

    if (period === 'weekly') {
        return `Week ${index + 1}`;
    }

    const month = new Date(today.getFullYear(), today.getMonth() - ago, 1);
    return month.toLocaleDateString('en-US', { month: 'short' });
}

/* Totals for the bars, the previous period and the top product */
function summarize(sales, period) {
    const { count } = PERIODS[period];
    const buckets = Array.from({ length: count }, () => ({ amount: 0, profit: 0 }));
    const byProduct = {};
    let previous = 0;

    sales.forEach(sale => {
        const ago = unitsAgo(sale, period);
        if (ago < 0) return;

        if (ago < count) {
            const bucket = buckets[count - 1 - ago];
            bucket.amount += sale.amount;
            bucket.profit += sale.amount - sale.cost;

            const entry = byProduct[sale.productName] || { amount: 0, quantity: 0 };
            entry.amount += sale.amount;
            entry.quantity += sale.quantity;
            byProduct[sale.productName] = entry;
        } else if (ago < count * 2) {
            previous += sale.amount;
        }
    });

    const total = buckets.reduce((sum, b) => sum + b.amount, 0);
    const profit = buckets.reduce((sum, b) => sum + b.profit, 0);

    let top = null;
    Object.keys(byProduct).forEach(name => {
        if (!top || byProduct[name].amount > top.amount) {
            top = { name, ...byProduct[name] };
        }
    });

    return { buckets, total, profit, previous, top };
}

function renderSummary(summary, period) {
    const { count, unit } = PERIODS[period];

    els.totalSales.textContent = Store.peso(summary.total);
    els.totalProfit.textContent = Store.peso(summary.profit);
    els.totalProfit.classList.toggle('is-negative', summary.profit < 0);

    if (summary.previous > 0) {
        const change = ((summary.total - summary.previous) / summary.previous) * 100;
        const rounded = Math.round(change);
        const sign = rounded > 0 ? '+' : '';

        els.changeNote.textContent = `${sign}${rounded}% vs the previous ${count} ${unit}s`;
        els.changeNote.className = `change-note ${change >= 0 ? 'change-up' : 'change-down'}`;
    } else {
        els.changeNote.textContent = summary.total > 0
            ? `Nothing to compare with in the previous ${count} ${unit}s`
            : 'No sales in this period yet';
        els.changeNote.className = 'change-note';
    }

    if (summary.top) {
        els.topName.textContent = summary.top.name;
        els.topMeta.textContent = `${Store.peso(summary.top.amount)} from ${summary.top.quantity} sold`;
    } else {
        els.topName.textContent = 'None yet';
        els.topMeta.textContent = '';
    }
}

function renderBars(summary, period) {
    const max = Math.max(0, ...summary.buckets.map(b => b.amount));
    const lastIndex = summary.buckets.length - 1;

    els.bars.innerHTML = summary.buckets.map((bucket, i) => {
        const height = max > 0 ? (bucket.amount / max) * 100 : 0;
        const current = i === lastIndex ? ' current' : '';

        return `
            <div class="bar-col">
                <div class="bar-track">
                    <div class="bar${current}" style="height: ${height}%"></div>
                </div>
                <span class="bar-label">${barLabel(i, period)}</span>
            </div>`;
    }).join('');
}

function renderRecent(sales) {
    const recent = [...sales]
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 5);

    els.recentList.innerHTML = recent.map(sale => {
        const date = parseISO(sale.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

        return `
            <li class="item">
                <div class="item-icon"><svg class="icon" aria-hidden="true"><use href="#i-peso"/></svg></div>
                <div class="item-body">
                    <p class="item-name">${Store.esc(sale.productName)}</p>
                    <div class="item-meta">
                        <span>Qty <strong>${sale.quantity}</strong></span>
                        <span>Amount <strong>${Store.peso(sale.amount)}</strong></span>
                        <span>${date}</span>
                    </div>
                </div>
                <button type="button" class="btn-icon-danger" data-id="${sale.id}" aria-label="Delete this sale">
                    <svg class="icon" aria-hidden="true"><use href="#i-trash"/></svg>
                </button>
            </li>`;
    }).join('');

    els.recentEmpty.hidden = sales.length > 0;
}

function render() {
    const sales = Store.load(SALES_KEY, []);
    const summary = summarize(sales, currentPeriod);

    renderSummary(summary, currentPeriod);
    renderBars(summary, currentPeriod);
    renderRecent(sales);
    els.chartHint.hidden = sales.length > 0;
}

function fillProductOptions() {
    const products = Store.load(PRODUCTS_KEY, []);
    const hasProducts = products.length > 0;

    els.productSelect.innerHTML = hasProducts
        ? products.map(p => `<option value="${p.id}">${Store.esc(p.name)}</option>`).join('')
        : '<option value="">No products yet</option>';

    els.productSelect.disabled = !hasProducts;
    els.saleSubmit.disabled = !hasProducts;
    els.noProducts.hidden = hasProducts;
}

function showSaleError(message) {
    els.saleError.textContent = message;
    els.saleError.hidden = false;
}

els.saleForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const product = Store.load(PRODUCTS_KEY, []).find(p => p.id === els.productSelect.value);
    const qty = parseInt(els.saleQty.value, 10);
    const date = els.saleDate.value;

    if (!product) return showSaleError('Choose a product.');
    if (!(qty >= 1)) return showSaleError('Quantity must be at least 1.');
    if (!date) return showSaleError('Choose a date.');
    if (date > Store.todayISO()) return showSaleError("A sale can't be dated in the future.");

    els.saleError.hidden = true;

    const sales = Store.load(SALES_KEY, []);
    sales.push({
        id: Store.uid(),
        productName: product.name,
        quantity: qty,
        amount: product.sell * qty,
        cost: product.cost * qty,
        date
    });
    Store.save(SALES_KEY, sales);

    els.saleQty.value = 1;
    render();
});

els.recentList.addEventListener('click', (e) => {
    const button = e.target.closest('button[data-id]');
    if (!button) return;
    if (!confirm('Delete this sale?')) return;

    const sales = Store.load(SALES_KEY, []).filter(sale => sale.id !== button.dataset.id);
    Store.save(SALES_KEY, sales);
    render();
});

document.querySelectorAll('[data-period]').forEach(button => {
    button.addEventListener('click', () => {
        currentPeriod = button.dataset.period;

        document.querySelectorAll('[data-period]').forEach(b => {
            b.setAttribute('aria-pressed', String(b === button));
        });

        render();
    });
});

els.saleDate.value = Store.todayISO();
els.saleDate.max = Store.todayISO();
fillProductOptions();
render();
