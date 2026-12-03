# Diabetes Reversal Lifestyle Institute — Android Mobile Application (React Native + Expo)

This directory (`expo-android-app/`) contains the standalone **React Native + TypeScript + Expo + Expo Router + React Native Paper + Lucide React Native + AsyncStorage** Android mobile application for **Diabetes Reversal Lifestyle Institute**.

## Demo Accounts

- **Patient Demo Account**:
  - User ID: `DRLI98765432` (or `ananya.rao@example.com`)
  - Password: `Patient@123`
- **Super Admin Demo Account**:
  - Username: `superadmin`
  - Password: `Admin@123`

## Local Development & Running on Android

1. Install dependencies:
   ```bash
   cd expo-android-app
   npm install
   ```
2. Start Expo development server:
   ```bash
   npx expo start --android
   ```
   Or scan the QR code using the **Expo Go** app on an Android phone.

## Building an Installable Android APK (Expo EAS)

`eas.json` is pre-configured with `"buildType": "apk"` on the `preview` profile and `"package": "com.drli.lifestyleinstitute"` in `app.json`.

1. Install and log into EAS CLI:
   ```bash
   npm install -g eas-cli
   eas login
   ```
2. Initialize project ID (first time only):
   ```bash
   eas build:configure
   ```
3. Build the Android `.apk` in the cloud:
   ```bash
   eas build --platform android --profile preview
   ```
4. Once EAS finishes building, download the `.apk` URL provided in the terminal or Expo dashboard.

### Installing the APK on an Android Device

- **Direct Phone Download**: Open the EAS `.apk` download link on your Android phone, tap the downloaded file, and allow "Install unknown apps" for your browser when prompted.
- **Via ADB (USB Debugging)**:
  ```bash
  adb install path/to/diabetes-reversal-lifestyle-institute.apk
  ```

## Medical & Demo Disclaimer

All health articles, courses, eBooks, testimonials, and Wellness Questionnaire scores are provided for educational self-reflection only and do not constitute medical diagnosis or treatment. Simulated payments and local `AsyncStorage` persistence are used for demo purposes.
