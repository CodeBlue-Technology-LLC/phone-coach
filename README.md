# Phone Coach

Browser-based iPhone 13 and Samsung Galaxy look-alikes for hands-on training and for guiding people over the phone.

**Live:**
- iPhone 13: https://codeblue-technology-llc.github.io/phone-coach/
- Samsung Galaxy: https://codeblue-technology-llc.github.io/phone-coach/samsung.html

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

## Hosting

Two static files (`index.html`, `samsung.html`) with no dependencies or internet access needed.
Served via GitHub Pages from `main`; it can also be dropped on any IIS / web server folder.

## Disclaimer

Internal training aid. A look-alike, not the real iOS or One UI — not affiliated with or endorsed by Apple, Samsung or Google.
Layouts are approximate.
