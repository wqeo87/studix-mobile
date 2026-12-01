# Studix mobile app (Expo / React Native)

Starter mobile app for the hackathon idea. Includes:
- subject picker and sample practice quizzes (math, physics, biology)
- answer feedback and explanations
- lab report draft form (local app state only)
- simple progress page

## Run on a phone (quick preview)
1. Install Node.js LTS on your computer.
2. In this folder, run `npm install`.
3. Run `npx expo start`.
4. Install Expo Go on your phone and scan the QR code. Keep phone and computer on the same Wi-Fi.

## Upload to GitHub
1. Create a new GitHub repository named `studix-mobile`.
2. Upload these project files (App.js, app.json, package.json, README.md) or use Git:
   ```bash
   git init
   git add .
   git commit -m "Initial Studix mobile app"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/studix-mobile.git
   git push -u origin main
   ```

## Build an Android APK (optional)
For a distributable APK, set up Expo Application Services (EAS) and follow Expo's current Android build guide. Build services require account setup and configuration; this source repository itself does not contain a compiled APK.

## Notes
The app is a hackathon prototype. Sample quiz questions are built in. Lab reports are stored in memory during the current app session; add persistent storage and a backend in a later version. It does not currently call an AI API.
