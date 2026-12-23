/* ==========================================================
   Products
   Saved on this device under the key "products".
   Profit = selling price - cost
   Margin = profit / selling price (same method as the calculator)
   ========================================================== */

const PRODUCTS_KEY = 'products';

const toggleBtn = document.getElementById('toggleAdd');
const addPanel = document.getElementById('addPanel');
const addForm = document.getElementById('addForm');
const nameInput = document.getElementById('productName');
const costInput = document.getElementById('productCost');
const sellInput = document.getElementById('productSell');
const addError = document.getElementById('addError');
const searchInput = document.getElementById('search');
const list = document.getElementById('productList');
const emptyAll = document.getElementById('emptyAll');
const emptySearch = document.getElementById('emptySearch');

function getProducts() {
    return Store.load(PRODUCTS_KEY, []);
}

function setAddOpen(open) {
    addPanel.hidden = !open;
    toggleBtn.setAttribute('aria-expanded', String(open));
    if (open) nameInput.focus();
}

function showAddError(message) {
    addError.textContent = message;
    addError.hidden = false;
}

toggleBtn.addEventListener('click', () => {
    setAddOpen(addPanel.hidden);
});

addForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const cost = parseFloat(costInput.value);
    const sell = parseFloat(sellInput.value);

    if (!name) return showAddError('Enter a product name.');
    if (!(cost >= 0)) return showAddError('Enter a cost of 0 or more.');
    if (!(sell > 0)) return showAddError('Enter a selling price greater than 0.');
    if (sell < cost) return showAddError('The selling price must be at least the cost.');

    addError.hidden = true;

    const products = getProducts();
    products.push({ id: Store.uid(), name, cost, sell });
    Store.save(PRODUCTS_KEY, products);

    addForm.reset();
    setAddOpen(false);
    render();
});

function render() {
    const all = getProducts();
    const query = searchInput.value.trim().toLowerCase();
    const shown = all.filter(product => product.name.toLowerCase().includes(query));

    list.innerHTML = shown.map(product => {
        const profit = product.sell - product.cost;
        const margin = (profit / product.sell) * 100;
        const profitClass = profit >= 0 ? 'good' : 'bad';
        const name = Store.esc(product.name);

        return `
            <li class="item">
                <div class="item-icon"><svg class="icon" aria-hidden="true"><use href="#i-package"/></svg></div>
                <div class="item-body">
                    <p class="item-name">${name}</p>
                    <div class="item-meta">
                        <span>Cost <strong>${Store.peso(product.cost)}</strong></span>
                        <span>Sell <strong>${Store.peso(product.sell)}</strong></span>
                        <span class="${profitClass}">Profit ${Store.peso(profit)} (${Store.percent(margin)})</span>
                    </div>
                </div>
                <button type="button" class="btn-icon-danger" data-id="${product.id}" aria-label="Delete ${name}">
                    <svg class="icon" aria-hidden="true"><use href="#i-trash"/></svg>
                </button>
            </li>`;
    }).join('');

    emptyAll.hidden = all.length > 0;
    emptySearch.hidden = all.length === 0 || shown.length > 0;
}

list.addEventListener('click', (e) => {
    const button = e.target.closest('button[data-id]');
    if (!button) return;

    const products = getProducts();
    const product = products.find(p => p.id === button.dataset.id);
    if (!product) return;

    if (!confirm(`Delete ${product.name}? Past sales will keep this name.`)) return;

    Store.save(PRODUCTS_KEY, products.filter(p => p.id !== product.id));
    render();
});

searchInput.addEventListener('input', render);

render();
