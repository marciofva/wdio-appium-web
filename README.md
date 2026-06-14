# Mobile Web Automation Framework

Automated test framework built with **WebdriverIO**, **TypeScript**, and **Appium** for executing mobile web tests on **Android Chrome**.

---

## Prerequisites

Install the following tools:

- Node.js (LTS version recommended)
- npm
- Java JDK
- Android Studio
- Android SDK
- Appium

### Install Appium Doctor

Appium Doctor validates your environment and helps identify missing dependencies.

```bash
npm i -g appium-doctor
```

### Install Required Appium Driver

```bash
appium driver install uiautomator2
```

### Install Appium Inspector Plugin

```bash
appium plugin install inspector
```

---

## Environment Validation

Before running the tests, verify that your environment is configured correctly.

### Verify Installed Versions

```bash
node -v
npm -v
java -version
adb version
appium -v
```

### Validate Appium Environment

Run:

```bash
appium-doctor --android
```

Expected result:

```text
✔ Node.js
✔ Java JDK
✔ Android SDK
✔ ANDROID_HOME
✔ adb
✔ Appium
```

Resolve any reported issues before continuing.

### Verify Installed Drivers

```bash
appium driver list --installed
```

Expected output should include:

```text
uiautomator2
```

### Verify Installed Plugins

```bash
appium plugin list --installed
```

Expected output should include:

```text
inspector
```

---

## Project Setup

Clone the repository:

```bash
git clone <repository-url>
cd <project-folder>
```

Install dependencies:

```bash
npm install
```

---

## Android Device Setup

### Real Device

1. Enable **Developer Options**.
2. Enable **USB Debugging**.
3. Connect the device via USB.
4. Verify connection:

```bash
adb devices
```

The device should appear in the list.

### Android Emulator

Start an emulator from Android Studio and verify:

```bash
adb devices
```

---

## Start Appium Server

Start Appium with the Inspector plugin enabled:

```bash
appium server --use-plugin inspector
```

By default, Appium runs at:

```text
http://127.0.0.1:4723
```

### Verify Appium Server

Open a browser and navigate to:

```text
http://127.0.0.1:4723/status
```

A successful response indicates the server is running correctly.

---

## Test Configuration

The framework uses the following capabilities:

```typescript
{
    platformName: 'Android',
    automationName: 'UiAutomator2',
    browserName: 'Chrome'
}
```

Update the configuration if your device requires additional capabilities such as:

- deviceName
- platformVersion
- udid
- chromedriverExecutable _(The current version is 149.0.7827.10)_ - [Download](https://googlechromelabs.github.io/chrome-for-testing/)

---

## Running Tests

Execute all tests:

```bash
npm run wdio
```

Run tests with the following configuration: **ENV=qa**, **PLATFORM=android**:

```bash
npm run test:qa:android
```

---

## Troubleshooting

### Device Not Detected

```bash
adb devices
```

If no device appears:

```bash
adb kill-server
adb start-server
adb devices
```

---

## Useful Commands

### Environment Validation

```bash
appium-doctor --android
```

### Installed Drivers

```bash
appium driver list --installed
```

### Installed Plugins

```bash
appium plugin list --installed
```

### Connected Devices

```bash
adb devices
```

### Start Appium

```bash
appium server --use-plugin inspector
```

### Execute Tests

```bash
npm run wdio
```

---

## Tech Stack

- WebdriverIO
- TypeScript
- Appium
- UiAutomator2
- Android
- Chrome Browser
- Node.js
