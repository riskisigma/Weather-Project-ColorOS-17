# 🌦️ Cuaca

An Android weather app with realistic skies, animations that follow your finger, and home screen widgets. The look is inspired by ColorOS 17.

![Screenshots of the Cuaca app](docs/pratinjau.jpg)

*Weather data in the screenshots is sample data.*

## ✨ Features

- ☁️ **Living skies:** volumetric clouds, rain, snow, fog, stars, and branching lightning that lights up the clouds
- 🌙 **Moon that matches today's phase**, based on NASA imagery of the lunar surface
- 📅 **Forecasts** for 24 hours and 7 days, plus a rain summary and daily tips
- 📊 **Detail cards:** air quality, UV, wind, humidity, pressure, sunrise and sunset, moon phase, and more. You can hide any card
- 👆 **Multiple cities:** swipe between them with spring-based motion
- 📱 **Widgets** in 4x2 and 2x2, with artwork that changes with the weather
- 🫧 **Stretchy UI:** cards, buttons, and menus follow your finger and bounce back, with a glow under your touch
- 🌐 **6 languages:** Indonesian, English, Malay, Spanish, Chinese, and Japanese
- ⚙️ **Animation modes:** Auto, High, and Saver
- 🔓 No account and no API key

## 📥 Installation

Requires Android 8.0 or later.

1. Open the **Actions** tab and pick the latest green **Build APK** run.
2. Download **cuaca-widget-apk** under Artifacts (you need to be signed in to GitHub), then extract it.
3. Copy `app-debug.apk` to your phone and open it.

⚠️ If the update is rejected, uninstall the old version first. This also deletes your saved cities and settings.

The full guide, including Android Studio and widget setup, is in [README-ANDROID.md](README-ANDROID.md) (Indonesian). See [CHANGELOG.md](CHANGELOG.md) for the version history (Indonesian).

## 🛠️ Tech

- **Interface:** HTML, CSS, and JavaScript in a WebView, with no libraries
- **Sky:** WebGL
- **Widgets and app shell:** Kotlin

## 🙏 Credits

- Weather, air quality, and city search: [Open-Meteo](https://open-meteo.com)
- Location names: BigDataCloud
- Font: OPPO Sans 3.0 © OPPO ([license](app/src/main/assets/fonts/OPPO-Sans-LICENSE.txt))
- About card image: ColorOS 17 wallpaper © OPPO
- Lunar surface map: NASA, via the three.js repository

Made by **riskigma**. This project is not affiliated with OPPO.
