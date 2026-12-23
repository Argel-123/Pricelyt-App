/* ==========================================================
   Google sign-in
   Uses the cordova-plugin-googleplus plugin, which opens the
   Google account picker on the phone. Google blocks sign-in
   inside embedded browsers such as the app's WebView, so this
   only works in the installed app, not in a desktop browser.
   ========================================================== */

// From Google Cloud Console: the "Web application" OAuth client ID
const GOOGLE_WEB_CLIENT_ID = '614116624115-72nr8ga7qbq34o5gtdqag37hj0qt0vnc.apps.googleusercontent.com';

/* Opens the account picker. Resolves with the Google account,
   or rejects if sign-in is cancelled or fails. */
function signInWithGoogle() {
    return new Promise((resolve, reject) => {
        const plugin = window.plugins && window.plugins.googleplus;

        if (!plugin) {
            reject(new Error('Google sign-in only works in the installed app.'));
            return;
        }

        plugin.login({ webClientId: GOOGLE_WEB_CLIENT_ID }, resolve, reject);
    });
}

/* Saves the Google account under "userdata", the same key the
   email sign-up uses, so the profile page can show it. */
function saveGoogleAccount(account) {
    const user = {
        name: account.displayName || '',
        email: account.email || '',
        companyname: '',
        provider: 'google'
    };

    localStorage.setItem('userdata', JSON.stringify(user));
}

/* The whole flow: sign in, save the account, open the dashboard.
   Call this from the Google button on the login and register pages. */
async function handleGoogleSignIn() {
    try {
        const account = await signInWithGoogle();
        saveGoogleAccount(account);
        window.location.href = 'pages/dashboard.html';
    } catch (err) {
        console.error('Google sign-in failed:', err);

        // Browser errors are Error objects with a message. Plugin errors are plain strings or codes.
        const reason = err instanceof Error ? err.message : `error code ${err}`;
        alert(`Google sign-in did not work: ${reason}`);
    }
}
