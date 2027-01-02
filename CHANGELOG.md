# Workout tracker changelog

Copyright (c) 2026 Torrell Williams. All rights reserved.

Newest version first. Your version number is at the bottom of Settings.

## v1.2.1 (Jan 1, 2027)
A small patch on top of v1.2.0. It includes everything in v1.2.0.

**Changed**
- **Single-arm triceps cable pulldown** now goes from a right-angle elbow to a fully straight arm, with a slight forward lean and the upper arm in line with the body. The picture and steps were redone.
- Version updates moved out of the README into this file.

**Files changed since v1.2.0:** `index.html` and `README.md`. New: `CHANGELOG.md`.

## v1.2.0 (Jan 1, 2027)
**Added**
- **Back swipe on Android:** swiping back or pressing the back button goes to the previous screen. Only Home closes the app. Your search and place in the list are kept.
- **Five new climbers** for the Goals tab: Short hair, Ponytail, Curls, Beard and Bun, each in six skin tones. Choose one in Settings under **Your climber**. The RCW climber is still the default.
- **Three exercises** (277 in total):
  - **7-7-10:** an EZ-bar curl split into 7 bottom-half, 7 top-half and 10 full reps. Search "7710".
  - **Forearm curl:** standing, with the EZ bar behind you.
  - **Single-arm cable curl.**
- **Iso search:** type "iso" to find exercises you do one arm or one leg at a time.

**Changed**
- **How to do it** starts closed on every exercise.
- "Single-arm cable pushdown" is now **Single-arm triceps cable pulldown**. The old name still works in search.

**Fixed**
- Climber movement: an elbow bent backward at the flag, one arm bent the wrong way at the summit, the back foot folded too far while walking, and one foot sank into the ground at camp.
- Climbers' ears now line up with the eyebrows and nose.
- The "Done, 3 lined up" button no longer covers **Add your own exercise**.

**Files changed since v1.1.0:** `index.html` and `README.md`.

## v1.1.0 (Dec 31, 2026)
**Added**
- **Goals tab:** targets for exercises, body weight and days a week. They check themselves off as you log workouts, and a cartoon climber walks up a mountain as you reach them.
- **Streak** on the Calendar, based on your weekly plan.
- **Rest days:** mark any day from Home or the Calendar.
- **Last week's workout:** the Workout tab shows what you did on the same day last week. Add one exercise or all of them with a tap.
- **Up next:** line up several exercises, then move through them with a **Next** button.
- **My setup:** save seat height, arm position and other machine settings for each exercise.
- **lb/kg switch** on the weight box, remembered for each exercise.
- **46 machine, Smith machine and cable exercises** (274 in total).
- **Search by other common names,** such as "pec deck" or "military press".
- **Delete** one exercise or a whole day from the Calendar, with Undo.
- **Moving emoji** in the streak card, made by Microsoft and stored inside the app.

**Changed**
- The streak replaced "lb lifted" on the Calendar.
- The week's workouts on the Calendar take up less space.
- Exercises you've done before show a smaller picture, so the weight and reps boxes are easier to reach.
- "Reverse pec deck" is now **Rear delt fly machine**, and "Pec deck machine fly" is now **Chest fly machine**. The old names still work in search.

**Files changed since v1.0.0:** `index.html`, `sw.js` and `README.md`. New: `THIRD_PARTY_NOTICES.md` and the `emoji` folder.

## v1.0.0 (Dec 30, 2026)
**First version that runs on its own,** hosted anywhere, with nothing tied to another service.
- **228 exercises** in nine body areas, each with an animation and written steps. Some are marked "Research pick".
- **Home screen** with a greeting, a week bar, a motivational message and a choice of emoji color.
- **Sets** with weight and reps, and last time's numbers filled in.
- **Set timer** with Start, Stop and Save set.
- **Calendar** of past workouts, with a colored dot for each body area.
- **Backup file** with reminders, and restore.
- **Works offline** and installs on a phone like an app.

## v0 (preview, Dec 27 to 30, 2026)
**First build**
- Animated exercises by body area, sets with weight and reps, and a calendar of past weeks.
- Step-by-step instructions for each exercise.
- Backup file with reminders.
