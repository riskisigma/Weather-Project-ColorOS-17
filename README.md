# 🌦️ Weather

An Android weather app with realistic skies, animations that follow your finger, and home screen widgets. Pick between two looks, inspired by ColorOS 17 and HyperOS 4.

🌐 **Website:** https://riskisigma.github.io/Weather-Project-ColorOS-17/

![The sky at dawn, day, dusk, and night](docs/skies.jpg)

*Weather data in the screenshots is sample data.*

## ✨ Features

- 🎨 **Two interface styles:** ColorOS 17 or HyperOS 4, switch any time in Settings
- 🛰️ **Rain radar:** see the rain around your city, from the last 100 minutes to one hour ahead
- ☁️ **Living skies:** volumetric clouds, rain, snow, fog, stars, and slender lightning that lights up the clouds
- 💧 **Rain that lands:** drops splash on the temperature and the cards, then run down them. You can turn it off
- 🏃 **Today's activities:** the best hours for running, drying laundry, washing the bike, riding, and opening windows
- 🪟 **Depth effect:** clouds drift in front of the temperature. You can turn it off
- 🌅 **Skies that follow the clock:** dawn, day, dusk, and night each have their own colors, based on sunrise and sunset in each city
- 🌙 **Moon that matches today's phase**, based on NASA imagery of the lunar surface
- 📅 **Forecasts** for 24 hours and 7 days, plus a rain summary and daily tips
- 📊 **Detail cards:** air quality, UV, wind, humidity, pressure, sunrise and sunset, moon phase, and more. You can hide any card
- 🍃 **AQI at a glance** under the temperature, which you can place on the left, center, or right
- 👆 **Multiple cities:** swipe between them and watch the old clouds drift away while the new ones move in
- 📱 **Animated widgets** in 2x2, 4x2, and 4x4: they play for about 5 seconds, then stop. Tap the arrow to switch cities, or let them follow your location
- 🏃 **Activities widget:** the best hours of the day right on your home screen
- 🔔 **Rain alerts and a morning summary** (both optional)
- 📈 **24-hour charts:** tap a detail card to open one
- 🫧 **Stretchy UI:** cards, buttons, and menus follow your finger and bounce back, with a glow under your touch
- 🌐 **6 languages:** Indonesian, English, Malay, Spanish, Chinese, and Japanese
- ⚙️ **Animation modes:** Auto, High, and Saver
- 🔋 **Light on battery and data:** drawing slows down when idle, and the app and widgets share downloads
- 🆕 **Update check** once a day (optional)
- 🔓 No account and no API key

## 📸 Screenshots

### 🎨 HyperOS 4 style and rain radar
![The HyperOS 4 style on a sunny day and in the rain, today's activities, and the rain radar](docs/hyperos.jpg)

### 🌧️ Weather effects
![Heavy rain, a thunderstorm, snow, and fog](docs/effects.jpg)

### ☁️ Switching cities
![Swiping from sunny Tokyo to cloudy Jakarta: the sky clears, then new clouds grow in](docs/transition.jpg)

### 📊 Cards, charts, cities, activities, and settings
![Detail cards, a 24-hour UV chart, the city list, today's activities, and settings](docs/features.jpg)

### 📱 Widgets
![Widgets](docs/widget.jpg)

## 📥 Installation

Requires Android 8.0 or later.

Download it from **Release Github** .apk , and then install it from File manager

⚠️ Updating from 4.3.0 or older? Uninstall the old version first. This also deletes your saved cities and settings. Versions after 4.4.0 can be installed over the previous one.

The full guide, including Android Studio and widget setup, is in [README-ANDROID.md](README-ANDROID.md) (Indonesian). See [CHANGELOG.md](CHANGELOG.md) for the version history (Indonesian).

## 🛡️ About the security warning

Android may show a warning when you install this app. That happens because the APK comes from GitHub instead of the Play Store, so Google doesn't recognize the developer. The warning alone doesn't mean a virus was found.

**What the app can access**
- 🌐 **Internet:** to load weather data
- 📍 **Location (optional):** to show the weather where you are. You can deny it and search for a city instead
- 📍 **Location all the time (optional):** only if you turn on "Widgets follow location"
- 🔔 **Notifications (optional):** only if you turn on rain alerts or the morning summary
- 🔁 **Run at startup:** so those alerts keep working after you restart your phone

It doesn't ask for access to your contacts, files, camera, or messages. It only connects to Open-Meteo (weather, air quality, and city search), BigDataCloud (location names), LibreWXR (rain radar, when you open it), and GitHub (update check, once a day).

**How to install**
1. Download the APK only from this repository.
2. Open the file. If asked, allow your browser or file manager to install unknown apps.
3. If Play Protect says the app is unrecognized, you can let it scan the app, then choose whether to install or if you can't install because of play protect, disable it then turn it on after installing.
4. When you're done, turn the unknown apps permission off again.

🔍 Want to check for yourself? The full source code is here, and you can build the APK with GitHub Actions.

## 🛠️ Tech

- **Interface:** HTML, CSS, and JavaScript in a WebView, with no libraries
- **Sky:** WebGL
- **Widgets and app shell:** Kotlin

## 🙏 Credits

- Weather, air quality, and city search: [Open-Meteo](https://open-meteo.com)
- Location names: BigDataCloud
- Rain radar: [LibreWXR](https://librewxr.net) (CC BY 4.0), with precipitation data from NOAA Enterprise Rain Rate (RRQPE)
- Radar base map: [Natural Earth](https://www.naturalearthdata.com) (public domain)
- Font: OPPO Sans 3.0 © OPPO ([license](app/src/main/assets/fonts/OPPO-Sans-LICENSE.txt))
- About card image: ColorOS 17 wallpaper © OPPO
- Lunar surface map: NASA, via the three.js repository

## 📱 Tested Phone

- Poco M6 Pro 4G | Helio G99 Ultra
- Poco X6 Pro 5G | Dimensity 8300 Ultra
- Other Phone? maybe you can try.
  
Made by **riskigma**. This project is not affiliated with OPPO or Xiaomi.
