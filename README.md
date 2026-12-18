# Phone Coach

Browser-based iPhone, Samsung Galaxy and Pixel / Motorola look-alikes for hands-on training and for guiding people over the phone.

**Live:**
- iPhone 13: https://codeblue-technology-llc.github.io/phone-coach/
- Samsung Galaxy: https://codeblue-technology-llc.github.io/phone-coach/samsung.html
- Pixel / Motorola (plain Android): https://codeblue-technology-llc.github.io/phone-coach/android.html

## What it does

### iPhone 13 (`index.html`)

- Realistic iPhone 13 (no Home button) with real gestures. Mouse click = tap, click-and-drag = swipe.
  - Swipe up from the bottom → Home
  - Swipe down top-left → Notifications
  - Swipe down top-right → Control Center
  - Swipe down in the middle of the Home Screen → Search
  - Side button → wake / lock
- iOS version toggle: **iOS 17/18** or **iOS 26** (Liquid Glass look, round back buttons)
- Guided lessons with an on-phone hint (pulsing ring or animated finger) and a **"Say to them"** script:
  wake & unlock · get back home · find Gmail · open a notification · search for an app ·
  connect to Wi-Fi · bigger text · flashlight · make a call
- Working apps: Settings (Wi-Fi, Bluetooth, Display, Text Size), Gmail, Messages, Phone, Camera, Photos, Safari

### Samsung Galaxy (`samsung.html`)

- One UI look-alike with a **One UI 5/6 vs 7/8** toggle (7 splits the pull-down: left = notifications, right = quick settings)
- **3-button vs swipe-gesture** navigation toggle (Samsung puts Back on the *right*)
- Gmail/Chrome/YouTube live in the **Google folder**, the classic "I can't find Gmail" trap
- Lessons: wake & unlock · Home · Back · find Gmail · Apps screen search · open a notification ·
  Wi-Fi (via the gear in the pull-down) · bigger text · flashlight · make a call

### Pixel / Motorola (`android.html`)

- Stock-Android look-alike covering Google Pixel, Motorola and most other non-Samsung Androids (OnePlus, Nokia, TCL, prepaid)
- **Android version toggle** (12–15 vs 16: Android 16 pull-down buttons are split, round icon = on/off, words = details; Internet opens a network list)
- **Brand toggle** (Pixel / Motorola: power-button position, Moto app, chop-chop flashlight tip)
- **Gestures vs 3-button** navigation (Back is on the *left*, opposite of Samsung)
- Alphabetical All-apps list, two-stage pull-down with the Settings gear, Google Phone keypad button
- Same 10 lessons as Samsung, adapted to stock Android paths

Every page has an on-screen keyboard (iOS, Samsung or Gboard style) that pops up when a text box is tapped, and an **iPhone | Samsung | Pixel / Moto** switcher and a "Not sure which phone they have?" helper.

## Phone look options (every page)

- **Appearance:** Light / Dark (phone dark mode, dark keyboard too)
- **Wallpaper:** 4 choices · **Text size:** Default / Large / Largest
- **Home screen:** Tidy / Busy (adds lots of everyday apps so finding Gmail is realistic)
- **Starting situation:** Airplane mode on, Wi-Fi off, low battery, Do Not Disturb, lots of notifications (free practice and Reset only; lessons always start clean)
- New lesson on every phone: **Turn off Airplane mode**
- Choices are remembered in the browser

Phone-specific:
- **iPhone:** model — Face ID (notch) / Dynamic Island / **Home button (SE / 8)** with its own gestures (press Home, Control Center from the bottom)
- **Samsung:** Easy mode, "Home screen only" layout (no Apps screen), Apps button on the Home screen
- **Pixel / Motorola:** Themed icons (one-color icons), 4×5 / 5×5 app grid, Motorola-style lock screen clock

## Hosting

Three static files (`index.html`, `samsung.html`, `android.html`) with no dependencies or internet access needed.
Served via GitHub Pages from `main`; it can also be dropped on any IIS / web server folder.

## Disclaimer

Internal training aid. A look-alike, not the real iOS or One UI — not affiliated with or endorsed by Apple, Samsung, Google or Motorola.
Layouts are approximate.
