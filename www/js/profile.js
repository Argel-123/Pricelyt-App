/* ==========================================================
   Profile
   Shows the account saved at registration (key: userdata) and
   stores app preferences (key: preferences).
   ========================================================== */

const PREFS_KEY = 'preferences';
const DEFAULT_PREFS = { notifications: true };

function readJSON(key) {
    try {
        return JSON.parse(localStorage.getItem(key));
    } catch (err) {
        return null;
    }
}

/* Never show the password here */
function showAccount() {
    const user = readJSON('userdata') || {};

    document.getElementById('profile-name').textContent = user.name || 'Pricelyt User';
    document.getElementById('profile-company').textContent = user.companyname || 'No company set';
    document.getElementById('profile-email').textContent = user.email || 'No email saved';
}

function getPrefs() {
    return { ...DEFAULT_PREFS, ...(readJSON(PREFS_KEY) || {}) };
}

function setPrefs(prefs) {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
}

const notifications = document.getElementById('notifications');
const resetBtn = document.getElementById('resetPrefs');

notifications.checked = getPrefs().notifications;

notifications.addEventListener('change', () => {
    setPrefs({ ...getPrefs(), notifications: notifications.checked });
});

resetBtn.addEventListener('click', () => {
    if (!confirm('Reset all preferences to their default values?')) return;

    localStorage.removeItem(PREFS_KEY);
    notifications.checked = DEFAULT_PREFS.notifications;
});

showAccount();
