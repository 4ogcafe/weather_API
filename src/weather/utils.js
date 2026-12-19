// Shared helpers for the weather screens.
// OpenWeatherMap returns unix times in UTC; the city's local time is UTC + timezone offset (seconds).

// weather-icons class for each condition: [day, night]
const ICONS = {
  Clear: ["wi-day-sunny", "wi-night-clear"],
  Clouds: ["wi-day-cloudy", "wi-night-alt-cloudy"],
  Rain: ["wi-day-rain", "wi-night-alt-rain"],
  Drizzle: ["wi-day-sprinkle", "wi-night-alt-sprinkle"],
  Thunderstorm: ["wi-day-thunderstorm", "wi-night-alt-thunderstorm"],
  Snow: ["wi-day-snow", "wi-night-alt-snow"],
  Haze: ["wi-day-haze", "wi-night-fog"],
  Fog: ["wi-day-fog", "wi-night-fog"],
  Mist: ["wi-dust", "wi-dust"],
  Smoke: ["wi-smoke", "wi-smoke"],
  Dust: ["wi-dust", "wi-dust"],
  Sand: ["wi-sandstorm", "wi-sandstorm"],
  Ash: ["wi-volcano", "wi-volcano"],
  Squall: ["wi-strong-wind", "wi-strong-wind"],
  Tornado: ["wi-tornado", "wi-tornado"],
};

export const iconFor = (main, night) => {
  const pair = ICONS[main] || ["wi-day-sunny", "wi-night-clear"];
  return night ? pair[1] : pair[0];
};

// A Date whose UTC fields show the city's local wall-clock time
export const cityDate = (sec, tz) => new Date((sec + tz) * 1000);

// Local hour of day as a decimal, e.g. 16.5 means 16:30
const localHour = (sec, tz) => {
  const d = cityDate(sec, tz);
  return d.getUTCHours() + d.getUTCMinutes() / 60;
};

export const isNight = (sec, tz, sunrise, sunset) => {
  const h = localHour(sec, tz);
  return h < localHour(sunrise, tz) || h >= localHour(sunset, tz);
};

const timeFmt = (sec, tz, opts) =>
  cityDate(sec, tz).toLocaleTimeString("en-US", { timeZone: "UTC", ...opts });

export const formatTime = (sec, tz) => timeFmt(sec, tz, { hour: "numeric", minute: "2-digit" });
export const formatHour = (sec, tz) => timeFmt(sec, tz, { hour: "numeric" });

export const dayKey = (sec, tz) => cityDate(sec, tz).toISOString().slice(0, 10);

export const weekday = (sec, tz) =>
  cityDate(sec, tz).toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" });

export const longDate = (sec, tz) =>
  cityDate(sec, tz).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

const DIRECTIONS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
export const windDirection = (deg) => (deg == null ? "" : DIRECTIONS[Math.round(deg / 45) % 8]);

// Dew point in °C (Magnus formula) from air temperature (°C) and relative humidity (%)
export const dewPoint = (t, rh) => {
  const a = 17.62;
  const b = 243.12;
  const alpha = Math.log(rh / 100) + (a * t) / (b + t);
  return (b * alpha) / (a - alpha);
};

const THEME_KIND = {
  Clear: "clear",
  Clouds: "clouds",
  Rain: "rain",
  Drizzle: "rain",
  Thunderstorm: "storm",
  Snow: "snow",
};

// Background theme class, e.g. "theme-clear-night"
export const themeClass = (main, night) =>
  `theme-${THEME_KIND[main] || "mist"}-${night ? "night" : "day"}`;

// Group 3-hourly forecast entries into days: min/max temperature and a representative condition
export const buildDays = (list, tz) => {
  const groups = {};
  list.forEach((item) => {
    const key = dayKey(item.dt, tz);
    if (!groups[key]) {
      groups[key] = { key, dt: item.dt, min: Infinity, max: -Infinity, main: item.weather[0].main, repDist: Infinity };
    }
    const g = groups[key];
    g.min = Math.min(g.min, item.main.temp_min);
    g.max = Math.max(g.max, item.main.temp_max);
    // The entry closest to midday represents the day
    const dist = Math.abs(localHour(item.dt, tz) - 13);
    if (dist < g.repDist) {
      g.repDist = dist;
      g.main = item.weather[0].main;
    }
  });
  return Object.values(groups).slice(0, 5);
};
