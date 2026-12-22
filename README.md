# KFruit

A pirate fruit clicker game.

## Files

- `index.html`: the page and all styles
- `js/game.js`: the game (fighting, fruits, gear, worlds, windows)
- `js/extras.js`: pets, crew and awards (names, numbers, artwork)
- `js/net.js`: online stuff (login, saves, leaderboard, codes, admin) using Firebase
- `js/config.js`: your Firebase config and owner username
- `js/fruiticons.js`: fruit emblem icons
- `vendor/`: Firebase SDK 13.5.1 (compat builds)
- `database.rules.json`: Realtime Database security rules

## Firebase setup

1. Go to console.firebase.google.com and create a project called `kfruit`.
2. **Build > Authentication > Get started > Sign-in method**: turn on **Email/Password**.
   (Players never type an email. The game turns `username + PIN` into a hidden login.)
3. **Build > Realtime Database > Create database**, then pick a location and start in **locked mode**.
4. Open the **Rules** tab, paste everything from `database.rules.json`, and press **Publish**.
5. **Project settings > Your apps > Web (</>)**: register an app, copy the `firebaseConfig` object
   and paste it into `js/config.js` as `firebase: { ... }`. Make sure `databaseURL` is included.
6. **Authentication > Settings > Authorized domains**: add `kevinkorexs.github.io`.

## Owner

The accounts named `kev` and `yunajoon` (set in `js/config.js` and in `database.rules.json`) become owners
the first time they log in. Make both accounts right away, before anyone else can take those names.

## Offline test mode

With `firebase: null` in `js/config.js` the game runs on one device only, and the admin panel unlocks
with the code in `offlineOwnerCode`.

## Title fonts

The title fonts in `fonts/title-*.woff2` come from Fontsource. Each font's licence is in `fonts/LICENSE-*.txt`.
