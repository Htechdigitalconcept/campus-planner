# Campus — CGPA & Study Planner

A client-side academic productivity app for Nigerian university students. First-run onboarding captures an optional name, institution, programme, year and grading scale; the workspace greeting and profile settings use those details. All academic records remain in browser `localStorage`; there is no backend, account, analytics, or paid service. The web build is installable as a PWA, and Capacitor Android/iOS project shells are included.

## Run locally

```bash
npm install
npm run dev
```

## Production build / Vercel

```bash
npm run build
```

Deploy as a Vite project on Vercel; `vercel.json` configures `npm ci`, `npm run build`, and output directory `dist`. No environment variables or backend services are required. A GitHub Actions workflow in `.github/workflows/ci.yml` verifies the production build on pushes and pull requests to `main`.

## Included

- 4.0 and 5.0 grading scales with editable grade-point values and classification thresholds.
- Weighted semester GPA and cumulative CGPA, configurable repeat-course rules, course and semester CRUD.
- Grade target projection with achievable/impossible outcomes and alternative classifications.
- Semester performance and cumulative CGPA trend charts.
- Weekly/daily study timetable with availability settings, course difficulty, class blocks, schedule generation, manual edits, and print layout.
- Exam countdowns, topic completion, priority-based revision plans for individual or all exams.
- Motivation lounge: weekly study bingo, self-authored flashcard quiz, weighted course picker, energy-aware task suggestions, and persistent personal milestones.
- CSV export, downloadable academic summary, JSON backup import/export, and confirmed local-data clearing.

## Calculation notes

GPA and CGPA are weighted by credit units: total quality points divided by total counted credit units. Missing grades and zero-credit courses are excluded. Repeated attempts use the configured latest, best, or all-attempt policy. Classification thresholds and grade points are editable because institutional policies vary. Target projections assume remaining credit units contribute equally and are estimates, not guaranteed outcomes.

The app starts empty; no sample academic records are inserted. Clearing browser storage can remove locally saved information, so export a JSON backup before switching devices or clearing data.

## Installable web app (PWA)

The build includes a web manifest, app icons, and an offline service worker. Deploy over HTTPS, then use the browser's **Install app** or **Add to Home Screen** action. On iPhone/iPad, open the site in Safari, tap **Share**, then **Add to Home Screen**. The install control also shows in the app header and Settings. On the first online visit, the service worker caches the app shell for later offline launch.

## Native Android / iOS shells

Capacitor source projects are included in `android/` and `ios/`:

```bash
npm install
npm run cap:sync
npm run cap:android  # opens Android Studio
npm run cap:ios      # opens Xcode (requires macOS)
```

To run on a connected Android device or emulator, use `npm run cap:run:android` after installing Android Studio and its SDK. Build a directly sideloadable debug APK with `npm run cap:apk:debug`; it is written to `android/app/build/outputs/apk/debug/app-debug.apk`. iOS builds and signing require Xcode on a Mac; use `npm run cap:run:ios`. Store-ready AAB/IPA files require release signing, device testing, and app-store credentials. The native app keeps records in its own on-device WebView storage; web-browser and native-app records do not automatically sync. Use the JSON backup/restore tools to move records between them.
