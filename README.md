# Phone Coach

A browser-based iPhone 13 look-alike for hands-on training and for guiding people over the phone.

**Live:** https://codeblue-technology-llc.github.io/phone-coach/

## What it does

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

## Hosting

It's a single static file (`index.html`) with no dependencies or internet access needed.
Served via GitHub Pages from `main`; it can also be dropped on any IIS / web server folder.

## Disclaimer

Internal training aid. A look-alike, not the real iOS — not affiliated with or endorsed by Apple or Google.
Layouts are approximate.
