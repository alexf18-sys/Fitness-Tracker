# Recomp: family fitness tracker

A single-file workout and body-composition tracker (`index.html`) that runs as a Claude artifact.

## What it does

- **Workouts:** a daily plan that adapts to the days you can train. Check off sets with reps, use the rest timer, swap exercises, and get "next time" weight suggestions.
- **Training style:** pick Lifting (minimal cardio), Balanced, or Cardio heavy. Each session adapts to it and to the time you have.
- **Progress:** charts for body weight, waist, body fat, strength (with an estimated 1-rep max), consistency, and daily stats. Apple Health exports can be imported.
- **Coach:** a Claude chat that reads your data and suggests new weights.

## Families and the leaderboard

- Each Claude login is one family of two people: person 1 is a man and person 2 is a woman. The defaults are Alex & Marisa; a new login is asked for its names, pre-filled as Sean & Alexa.
- Every person's workouts, weights and body data are stored privately under that login.
- The **Leaderboard** on the Progress tab ranks everyone in every family. Each login shares only derived numbers: workouts this week, workouts in the last 4 weeks, week streak, average strength gain %, cardio minutes, and progress toward goal weight. Scoring uses effort and % progress, not raw weight, so men and women compete fairly.

## Using it

The app is published as a Claude artifact. Share the artifact from Claude with the other family's Claude account, giving them access that lets them contribute, so their login can post to the shared leaderboard. Changes in this repo go live after republishing `index.html` to the artifact.
