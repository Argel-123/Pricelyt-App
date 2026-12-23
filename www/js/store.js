/* ==========================================================
   Shared helpers for the app pages.
   Load this file before each page's own script.
   ========================================================== */

const Store = (() => {
    const pesoFormat = new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP'
    });

    /* Read a saved value. Returns fallback when nothing is saved or the data can't be read. */
    function load(key, fallback) {
        try {
            const value = JSON.parse(localStorage.getItem(key));
            return value === null ? fallback : value;
        } catch (err) {
            return fallback;
        }
    }

    function save(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }

    function peso(amount) {
        return pesoFormat.format(amount);
    }

    function percent(value) {
        return `${value.toFixed(1)}%`;
    }

    function uid() {
        return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    }

    /* Today's date as YYYY-MM-DD, in the phone's local time */
    function todayISO() {
        const now = new Date();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        return `${now.getFullYear()}-${month}-${day}`;
    }

    /* Escape text before it goes into HTML */
    function esc(text) {
        return String(text).replace(/[&<>"']/g, ch => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[ch]);
    }

    return { load, save, peso, percent, uid, todayISO, esc };
})();
