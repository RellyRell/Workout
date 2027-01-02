# Workout tracker

Copyright (c) 2026 Torrell Williams. All rights reserved.

A private workout tracker with 277 animated exercises. It runs in a web browser, installs on a phone like an app and works offline. It has no accounts, no cloud storage and no tracking. Workouts stay on the device you log them on.

**Version 1.2.0** (Jan 1, 2027)

---

## What's new in 1.2.0

- **Back swipe on Android:** swiping back or pressing the back button goes to the previous screen. Only Home closes the app.
- **Five new climbers:** pick one in Settings under **Your climber**, in any of six skin tones. The RCW climber is still there.
- **Smoother climber movement:** elbows, ankles, feet and ears were corrected on every climber.
- **Three new exercises:** 7-7-10 (search "7710"), Forearm curl and Single-arm cable curl.
- **Iso search:** type "iso" to find exercises you do one arm or one leg at a time.
- **How to do it** now starts closed.

## What was new in 1.1.0

- **Goals:** set targets for exercises, body weight and days a week, and watch your climber go up the mountain as you reach them.
- **Last week's workout:** the Workout tab shows what you did on the same day last week. Add one exercise or all of them with a tap.
- **Up next:** line up several exercises and move from one to the next without going back.
- **My setup:** save seat height, arm position and other machine settings for each exercise.
- **lb/kg switch:** change the unit for one exercise without changing the rest.
- **46 more machine and cable exercises,** and search by other common names, such as "pec deck".
- **Streak and rest days** on Home and the Calendar.
- **Delete** an exercise or a whole day from the Calendar, with Undo.

Version 1.0.0 (Dec 30, 2026) was the first version that ran on its own.

---

## What's in this folder

| Item | What it does |
|---|---|
| `index.html` | The whole app |
| `sw.js` | Keeps a copy of the app on your device so it opens without internet |
| `manifest.webmanifest` | Tells your phone the app's name and icon |
| `icon-180.png`, `icon-192.png`, `icon-512.png` | The app's icon |
| `emoji` (folder) | The 19 moving emoji pictures |
| `THIRD_PARTY_NOTICES.md` | The license for the emoji, which Microsoft made. Keep it with the app. |
| `README.md` | This guide |

That's **8 files and 1 folder**.

---

## Part 1: Put the app online (about 15 minutes, an estimate)

This uses GitHub Pages, which is free for public repositories. You only do this once. Do it on a computer. You need a GitHub account.

**Get the files ready**

1. Right-click the `workout-tracker-v1.2.0.zip` file, choose **Extract All**, then **Extract**.
2. Open the folder that appears, then open the `workout-tracker` folder inside it. You should see 8 files and a folder named `emoji`. Leave this window open.

**Make the repository** (a project folder on GitHub)

3. Go to `github.com` and sign in.
4. Click the **+** menu in the upper-right corner, then **New repository**.
5. In the name box, type `workout-tracker`. Choose carefully: the name becomes part of the app's address, and your workouts are tied to that address.
6. Choose **Public**. Free accounts need this for GitHub Pages. It lets anyone see the app's code and artwork, but not your workouts.
7. Leave everything else as it is and click **Create repository**. You should see a page for your new repository.

**Upload the files**

8. Click the **uploading an existing file** link. If you don't see it, click **Add file**, then **Upload files**.
9. Go back to your folder window. Click any file once, then press **Ctrl + A** to select everything (on a Mac, **Command + A**).
10. Drag everything onto the GitHub page, including the `emoji` folder. Wait until the uploads finish. You should see 27 files listed, and 19 of them are in `emoji`.
11. Click the green **Commit changes** button. You should see the 8 files and the `emoji` folder.

**Turn on the website**

12. Click **Settings** near the top of the repository, then **Pages** in the menu on the left.
13. Under **Source**, choose **Deploy from a branch**.
14. Under **Branch**, change **None** to **main**, leave the folder as **/ (root)**, and click **Save**.
15. Wait up to 10 minutes, then refresh the page. You should see your app's address, which looks like `https://YOUR-GITHUB-NAME.github.io/workout-tracker/`.
16. Open that address. You should see "Let's Work" on the Home screen.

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
4. You should see a message saying how many exercises were restored. Check your Calendar and Goals to be sure.

Do this on the same phone. If the file is on another device, send it to yourself first.

---

## Updating the app later

1. In the app, open Settings and tap **Save backup file** first, to be safe.
2. Unzip the new version into a **new folder**.
3. On GitHub, open your `workout-tracker` repository and click **Add file**, then **Upload files**.
4. Drag in everything from the new folder, including the `emoji` folder, and click the green **Commit changes** button. The new files replace the old ones.
5. Wait up to 10 minutes. Open the app once while online, close it fully, then open it again.
6. Check the version number at the bottom of Settings.

Your workouts, goals and machine settings stay in place, as long as the app's address stays the same.

## Try it on your computer first (optional)

1. Open the unzipped `workout-tracker` folder.
2. Double-click `index.html`. The app opens in your browser. Workouts you log this way stay in that browser only.

## Moving to a home server later

Copy the same 8 files and the `emoji` folder into any web server's folder. Installing and offline use need a secure (`https`) address. A new address starts empty, so save a backup at the old address and restore it at the new one.

## If something goes wrong

| What you see | What to do |
|---|---|
| "404" page | Wait 10 minutes and refresh. Then check that `index.html` is in the main list of files, not inside another folder. |
| Emoji don't move | Check that your repository has a folder named `emoji` with 19 files in it. If not, upload that folder again. They also stay still if your phone is set to reduce motion. |
| Old version after an update | Close the app fully and open it twice while online. |
| No workouts on iPhone | Open it from the Home Screen icon, not Safari. If they're still missing, restore your newest backup. |
| Backup file won't save | Use **Copy as text** in Settings and paste it into your notes. |
