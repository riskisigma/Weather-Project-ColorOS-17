# 🌦️ Weather

A beautiful Android weather app with realistic clouds, fluid ColorOS 17-style
animations, and a home-screen widget — powered by free Open-Meteo data (no API key).

## ✨ Introduction

Cuaca Widget turns live weather into a living scene. Instead of flat icons, the
whole screen reacts to the sky: volumetric clouds drift by, rain streaks down,
lightning flashes, snow falls, and the stars and moon come out at night. It's
built to feel smooth, modern, and right at home on ColorOS.

## 🎯 Purpose

The goal is a weather app that's genuinely nice to look at and open every day —
accurate forecasts wrapped in a calm, animated interface that matches the polish
of the system it runs on, while staying lightweight and free to use.

## 🚀 Features

### 🌥️ Realistic animated sky
- Volumetric, realistic clouds (ColorOS 17 style) with depth and shading
- Live effects for rain, heavy rain, thunderstorms, snow, fog, and clear skies
- Day/night sky with sun, stars, and moon
- Front clouds layer over the temperature for a real sense of depth

### 📊 Detailed forecast
- Current temperature, condition, and daily high/low
- 24-hour hourly forecast
- 7-day forecast with a Line (graph) or List view
- Rain summary ("Rain expected to ease around 19:00")
- Today's tips (umbrella, sunscreen, jacket, mask, lightning, hydration)
- Extra cards: air quality (AQI, PM2.5, PM10), feels-like, humidity, wind,
  pressure, UV, visibility, dew point, cloud cover, rainfall, sunrise/sunset,
  and moon phase

### 🪄 Fluid interface
- Springy, ColorOS 17-style animations for launch, city switching, and cards
- Fixed city title & menu button that stay put while you scroll, with a subtle
  top gradient shade
- Swipe left/right to switch cities; elastic page dots at the bottom
- Polished settings: rounded cards, raised colored icons, white segmented pills

### 🏠 Home-screen widgets
- 4x2 and 2x2 widgets with a weather-based background (sun, clouds, rain, storm,
  snow, fog, moon & stars)
- Auto-refresh (~30 min) and instant update when city/unit/language changes

### 🌍 Personalization
- 6 languages: Indonesia, English, Melayu, Español, 中文, 日本語 (follows system language)
- Units: °C/°F, km/h · m/s · mph, 12/24-hour
- Use my location (auto city name) or search any city
- Choose which cards to show, plus Auto/High/Saver performance modes

## 📥 Download

### Build the APK via GitHub Actions (no PC needed)
1. Go to the **Actions** tab of this repository.
2. Open the **Build APK** workflow and click **Run workflow** (or just push to `main`).
3. Wait ~5 minutes for the green check, open the run, and download the
   **cuaca-widget-apk** artifact.
4. Unzip it to get `app-debug.apk`.

### Install on your phone
1. Copy `app-debug.apk` to your phone and open it.
2. Allow "Install from this source" if prompted.
3. Open **Cuaca**, allow location access on first launch (or search a city), and
   long-press your home screen → Widgets → **Cuaca** to add a widget.

> Note: this is a debug APK signed with a debug key — fine for personal use, not
> for the Play Store.

## 🛠️ Tech
- WebView UI (HTML/CSS/Canvas) sharing the same look across platforms
- Kotlin host activity + home-screen widgets
- Weather & air quality data from [Open-Meteo](https://open-meteo.com) (free, no API key)

## 📄 License
Personal project — free to use and modify.
