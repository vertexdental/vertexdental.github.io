# Vertex Dental Supply

A dental supply shop app in English and Arabic: product catalogue, cart and checkout, order tracking, student stage packages, courses, a moderated community, and an owner area for orders, stock, counter sales and content.

## Open it

Once GitHub Pages is on, the site is at:
https://ahmadmedicine2002-art.github.io/vetrex-dental/

## How data is saved

This version has no accounts and no server. Everything (stock, orders, posts) is saved in the browser of the phone or computer that uses it. Orders placed on one phone are not seen on another yet. A shared online database and an owner login are the next step before real customers use it.

## Files

- `index.html`: page layout and design
- `app.js`: everything the app does, including the English and Arabic text
- `img/`: product photos and the logo

## The app

Vertex Dental Supply runs in the browser. Open `index.html` or the GitHub Pages link.

- **Owner**: 4 places. Sales (all receipts), Stock (items, purchases, packages, courses, buy stock with new items), Approve (rep and admin receipts, online orders, posts, comments), Data (profit, spends, team and targets).
- **Admins**: make receipts that need the owner's OK, and approve or hide posts and comments.
- **Representatives**: make receipts and see their month against their target.
- **Doctors and students**: shop, courses (students also get stage packages), their own community.
- Receipts save as a PDF file you can share or keep on the phone.
- English, Arabic and Kurdish. Item names and prices always stay in English. Works in light and dark mode.

Files: `index.html` (layout and styles), `js/core.js` (data and rules), `js/views.js` (screens), `js/ar.js` and `js/ku.js` (translations).
Data is saved in the browser of each device (localStorage key `vx4`).

## Online data (Firebase)
- Data is shared between phones with Firebase (project `vertex-dental-9fbf1`): sign-in with Firebase Authentication (email + password) and data in Cloud Firestore.
- Security rules are in `firestore.rules`. Paste them in Firebase console → Firestore Database → Rules → Publish when they change.
- Staff accounts (owner, admins, reps) get their role from their email (see `STAFF` in `js/core.js` and `staffRole` in the rules).
- Costs and profit are stored in the `sec` collection, which only the owner can read.
- Firebase SDK files are in `js/fb/` (Firebase JS SDK 11, compat build).

## Photo credits

Background photos come from Wikimedia Commons:

- `img/wolf.jpg`: "Howling White Wolf (cropped)" by Baccharus, CC BY 3.0
- `img/bg-clinic.jpg`: "A dental chair in a dentist clinic in North Carolina, United States" by Harrison Keely, CC BY 4.0
- `img/bg-tools.jpg`: "Dentist tool - dental equipment 01" by Neva79, CC0
- `img/bg-city.jpg`: "View of Sulaymaniyah (Slemani) City in Winter - Snow 2015" by Diyar Muhammed, CC BY-SA 4.0
- `img/bg-stock.jpg`: "Warehouse interior showcasing organized shelving and packages" by Shixart1985, CC BY 2.0

In the app the photos are darkened and toned blue.
