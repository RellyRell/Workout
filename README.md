# Workout tracker

Copyright (c) 2026 Torrell Williams. All rights reserved.

A private workout tracker with 228 animated exercises. It runs in a web browser, installs on a phone like an app and works offline. It has no accounts, no cloud storage and no tracking. Workouts stay on the device you log them on.

**Version 1.0.0** (Dec 30, 2026): first version that runs on its own.

---

## What's in this folder

| File | What it does |
|---|---|
| `index.html` | The whole app |
| `sw.js` | Keeps a copy of the app on your device so it opens without internet |
| `manifest.webmanifest` | Tells your phone the app's name and icon |
| `icon-180.png`, `icon-192.png`, `icon-512.png` | The app's icon |
| `README.md` | This guide |

---

## Part 1: Put the app online (about 15 minutes, an estimate)

This uses GitHub Pages, which is free. You only do this once. You need a GitHub account.

1. On your computer, right-click the `workout-tracker-v1.0.0.zip` file, choose **Extract All**, then **Extract**. You should see a folder named `workout-tracker` with 7 files in it.
2. Go to `github.com` and sign in.
3. Click the **+** menu in the upper-right corner, then **New repository**.
4. In the name box, type `workout-tracker`.
5. Choose **Public**. Free accounts need this for GitHub Pages. It makes the app's code public, not your workouts.
6. Leave everything else as it is and click **Create repository**. You should see a page for your new repository.
7. Click the **uploading an existing file** link. If you don't see it, click **Add file**, then **Upload files**.
8. Open the `workout-tracker` folder on your computer, select all 7 files and drag them onto the page. Drag the files, not the folder. Wait until all 7 are listed.
9. Click the green button at the bottom (**Commit changes**). You should see the 7 files listed.
10. Click **Settings** near the top of the repository, then **Pages** in the menu on the left.
11. Under **Source**, choose **Deploy from a branch**.
12. Under **Branch**, change **None** to **main**, leave the folder as **/ (root)**, and click **Save**.
13. Wait up to 10 minutes, then refresh the page. You should see your app's address, which looks like `https://YOUR-GITHUB-NAME.github.io/workout-tracker/`.

## Part 2: Install it on your phone

**iPhone**
1. Open **Safari** and go to your app's address.
2. Tap the **Share** button (a square with an arrow pointing up), then **Add to Home Screen**, then **Add**.
3. Open the app from its new icon. You should see "Let's Work" with no browser bar around it.

Always use the icon from now on. On iPhone, the icon and the Safari page keep separate workouts.

**Android**
1. Open **Chrome** and go to your app's address.
2. Tap the **three dots**, then **Add to Home screen** or **Install app**, and confirm.
3. Open the app from its new icon.

## Part 3: Bring over workouts you've already logged

1. In the **old** app, open Settings (top right of Home) and tap **Save backup file**. You should see "Backup file saved".
2. Open the **new** app from its icon.
3. Open Settings. Under **Restore**, tap **Backup file** and choose the file you just saved.
4. You should see a message saying how many exercises were restored. Check your Calendar to be sure.

Do this on the same phone. If the file is on another device, send it to yourself first.

---

## Updating the app later

1. In the old copy, save a backup first, to be safe.
2. Unzip the new version into a **new folder**.
3. On GitHub, open your `workout-tracker` repository and click **Add file**, then **Upload files**.
4. Drag in all the files from the new folder and click the green button. They replace the old ones.
5. Wait up to 10 minutes. Open the app once while online, close it fully, then open it again.
6. Check the version number at the bottom of Settings.

Your workouts stay in place, as long as the app's address stays the same.

## Try it on your computer first (optional)

1. Open the unzipped `workout-tracker` folder.
2. Double-click `index.html`. The app opens in your browser. Workouts you log this way stay in that browser only.

## Moving to a home server later

Copy the same 7 files into any web server's folder. Installing and offline use need a secure (`https`) address. A new address starts empty, so save a backup at the old address and restore it at the new one.

## If something goes wrong

| What you see | What to do |
|---|---|
| "404" page | Wait 10 minutes and refresh. Then check that `index.html` is in the main list of files, not inside another folder. |
| Old version after an update | Close the app fully and open it twice while online. |
| No workouts on iPhone | Open it from the Home Screen icon, not Safari. If they're still missing, restore your newest backup. |
| Backup file won't save | Use **Copy as text** in Settings and paste it into your notes. |
