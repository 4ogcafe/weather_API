# Weather-API Demo Guide

This guide walks through the main features of the Weather-API app.

![Weather-API overview](demo/app-overview.png)

## Before you start

1. Run the app locally: `npm install`, then `npm start`.
2. Open http://localhost:3000 in your browser (use another port if 3000 is busy).

## Walkthrough

### 1. Search for a city by name with region

Type `Japan, tokyo` in the search box and press **Search**.
The card shows the city, today's date, the current temperature, the condition, and the day's high and low.

### 2. Start a search with the button

Click **Search** to load the weather for the city in the box.
A loading message appears while the data is fetched.

### 3. Replace the city name

Select the text in the search box and type a new city name, for example `Nepal`.

### 4. Search again

Click **Search** again.
The card updates for the new city, including the local time, sun times, and the background theme.

### 5. Check the details

- **Hourly forecast:** the next 24 hours, with rain chance where it applies.
- **5-day forecast:** daily low and high, shown as a range bar for the week.
- **Detail tiles:** feels like, humidity and dew point, wind, pressure, cloud cover, visibility, sunrise, and sunset.

## Troubleshooting

- **"City not found":** check the spelling, or try the city name in English.
- **"Invalid API key" or other API errors:** the OpenWeatherMap key may be inactive or rate-limited. See the note in the README.
- **Empty page:** check the browser console for network errors.
