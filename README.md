# CRM Portal Mobile 📱

A cross-platform (iOS & Android) CRM app built with [Expo](https://expo.dev) SDK 57, Expo Router, TypeScript, and NativeWind (Tailwind CSS).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```
2. Start the dev server

   ```bash
   npx expo start
   ```

   In the output, press `i` for the iOS simulator, `a` for an Android emulator, `w` for web, or scan the QR code with [Expo Go](https://expo.dev/go).

You can start developing by editing files inside `src/app` (routes) and `src/screens`. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Run on a physical device

Works from macOS, Windows, or Linux. Install [Android Platform Tools](https://developer.android.com/tools/releases/platform-tools) (`adb`) first; on macOS/Linux you can also use `brew install android-platform-tools`.

### Android (USB)

1. On the phone: enable **Developer options** → turn on **USB debugging**.
2. Connect via USB and authorize the RSA prompt, then confirm the device is listed:

   ```bash
   adb devices
   ```
3. Run the app — Expo installs and launches it on the connected device:

   ```bash
   npx expo run:android        # dev build, or:
   npx expo start --tunnel     # then press `a`, or scan the QR in Expo Go
   ```

### Android (Wi-Fi, `adb connect`)

Same network, no cable:

```bash
adb tcpip 5555                 # run once while still on USB
adb connect <PHONE_IP>:5555    # e.g. adb connect 192.168.1.42:5555
adb devices                    # verify it shows <ip>:5555
npx expo start                 # press `a`
```

> Android 11+ can pair fully wirelessly: **Developer options → Wireless debugging → Pair device with pairing code**, then `adb pair <ip>:<port>`.

### Mirror / control the device with scrcpy

[scrcpy](https://github.com/Genymobile/scrcpy) mirrors and controls the device from your desktop over the same `adb` connection — handy for demos and testing without picking up the phone.

```bash
# install: macOS `brew install scrcpy` · Windows `winget install scrcpy` (or Chocolatey) · Linux `apt install scrcpy`
scrcpy                         # mirror the connected device
```

### Android Studio (emulator)

1. Install [Android Studio](https://developer.android.com/studio) and open **Device Manager**.
2. Create a virtual device (e.g. Pixel 7, latest system image) and start it.
3. With the emulator running:

   ```bash
   npx expo start                # press `a`
   ```

### iOS

- **Simulator (macOS only):** install Xcode, then `npx expo start` and press `i`.
- **Physical iPhone:** install [Expo Go](https://apps.apple.com/app/expo-go/id982107779) and scan the QR from `npx expo start` (same Wi-Fi, or add `--tunnel`).

## Project structure

```text
src/
  api/          # axios instance + resource functions
  hooks/        # React Query hooks + query client
  components/   # reusable UI primitives
  screens/      # one folder per screen
  app/          # Expo Router route files (thin re-exports)
  navigation/   # route helpers + linking config
  store/        # Zustand stores
  types/        # TypeScript models
  utils/        # formatting, colors, mock data
```

## Learn more

- [Expo documentation](https://docs.expo.dev/) · [Expo Router](https://docs.expo.dev/router/introduction) · [NativeWind](https://www.nativewind.dev/)
