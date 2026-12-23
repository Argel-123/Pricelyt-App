# Pricelyt

Pricelyt is an Android app for small business owners. It calculates selling prices, profit margins, and discounts, tracks products, and summarizes sales.

## Features

- Email sign-up and login, plus Google sign-in
- **Calculator:** selling price, total cost, profit, and profit margin for a product
- **Discount Calc.:** discounted price, discount amount, and profit when you enter a cost
- **Products:** add, search, and delete products, with profit and margin for each one
- **Sales Summary:** record sales and view totals, profit, and the top product by day, week, or month
- **Profile:** account details, notification setting, and reset to defaults

## Tech stack

- HTML, CSS, and JavaScript
- [Apache Cordova](https://cordova.apache.org/) for the Android app
- [cordova-plugin-googleplus](https://github.com/EddyVerbruggen/cordova-plugin-googleplus) for Google sign-in
- Browser `localStorage` for saving data on the device

## Project structure

```
Pricelyt/
├── config.xml          Cordova settings: app ID, name, and icon
├── package.json        Project dependencies
└── www/                The app itself. Only this folder is packaged into the APK.
    ├── css/            Stylesheets (app.css is shared by every page)
    ├── img/            Logos and icons
    ├── js/             Scripts (store.js is shared by the tool pages)
    ├── pages/          Dashboard, Calculator, Products, Discount, Sales, and Profile
    ├── index.html      Splash screen
    ├── login.html      Login page
    └── register.html   Sign-up page
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS version)
- Java JDK 17
- [Android Studio](https://developer.android.com/studio), with the Android SDK installed
- Cordova CLI:

  ```bash
  npm install -g cordova
  ```

### Install

```bash
git clone https://github.com/Argel-123/Pricelyt-App.git
cd Pricelyt-App
npm install
cordova platform add android
```

### Run on your phone

1. On your phone, turn on **Developer options** and **USB debugging**.
2. Connect the phone with a USB cable and allow the computer when the phone asks.
3. Run:

   ```bash
   cordova run android
   ```

### Build the APK

```bash
cordova build android
```

The debug APK is created at:

```
platforms/android/app/build/outputs/apk/debug/app-debug.apk
```

## Google sign-in setup

Google sign-in needs OAuth clients in your own Google Cloud project.

1. In [Google Cloud Console](https://console.cloud.google.com/), create a project and set up **Google Auth Platform** with your email as a test user.
2. Create a **Web application** OAuth client. Copy its client ID into `GOOGLE_WEB_CLIENT_ID` in `www/js/google-auth.js`.
3. Create an **Android** OAuth client with:
   - **Package name:** `com.pricelyt.app` (the `id` in `config.xml`)
   - **SHA-1:** the fingerprint of the key used to sign your APK
4. Install the plugin with your Web client ID:

   ```bash
   cordova plugin add cordova-plugin-googleplus --variable WEB_APPLICATION_CLIENT_ID=YOUR_WEB_CLIENT_ID --variable REVERSED_CLIENT_ID=com.googleusercontent.apps.YOUR_WEB_CLIENT_ID_PREFIX
   ```

   `YOUR_WEB_CLIENT_ID_PREFIX` is the part before `.apps.googleusercontent.com`.

Google sign-in only works in the installed app, not in a desktop browser.

**Never commit your OAuth client secret.** The `client_secret*.json` file downloaded from Google Cloud should stay out of the repository. Add `client_secret*.json` to `.gitignore`.

## Data and privacy

Accounts, products, and sales are saved in the phone's local storage. Nothing is sent to a server, and the data doesn't sync between devices. Uninstalling the app or clearing its data deletes everything.

## Known limitations

- Each phone keeps one account. Signing in with Google replaces the email account saved on that phone.
- The Dashboard figures are sample values. They aren't connected to saved sales yet.
- Google sign-in works only for test users while the Google app is in testing mode.
- Passwords are stored unencrypted on the device. Use a server-side account system before a public release.

## Author

Argel Joseph Posadas

## License

TBD
