import React from "react";
import { HourlyForecast, DailyForecast } from "./forecast";
import {
  iconFor,
  isNight,
  formatTime,
  longDate,
  dayKey,
  buildDays,
  windDirection,
  dewPoint,
} from "./utils";

const Tile = ({ icon, label, value, sub }) => (
  <div className="tile">
    <div className="tile-label">
      <i className={`wi ${icon}`} aria-hidden="true" />
      {label}
    </div>
    <div className="tile-value">{value}</div>
    {sub && <div className="tile-sub">{sub}</div>}
  </div>
);

const feelsLikeNote = (feels, temp) => {
  const diff = feels - temp;
  if (diff >= 1) return "Humidity makes it feel warmer";
  if (diff <= -1) return "Wind makes it feel cooler";
  return "Similar to the actual temperature";
};

const Weathercard = ({ current, forecast }) => {
  const tz = current.timezone;
  const { sunrise, sunset, country } = current.sys;
  const { temp, feels_like, temp_min, temp_max, humidity, pressure } = current.main;
  const condition = current.weather[0];
  const night = isNight(current.dt, tz, sunrise, sunset);

  const wind = current.wind || {};
  const windKmh = Math.round((wind.speed || 0) * 3.6);
  const gustKmh = wind.gust ? Math.round(wind.gust * 3.6) : null;
  const windSub =
    [windDirection(wind.deg), gustKmh ? `Gusts ${gustKmh} km/h` : null]
      .filter(Boolean)
      .join(" · ") || "Calm";

  const cloudAll = current.clouds ? current.clouds.all : null;
  const cloudSub =
    cloudAll === null ? "" : cloudAll >= 80 ? "Mostly cloudy" : cloudAll >= 40 ? "Partly cloudy" : "Mostly clear";

  const visibility = current.visibility != null ? current.visibility : null;
  const visibilitySub =
    visibility === null ? "" : visibility >= 10000 ? "Clear view" : "Reduced visibility";

  const days = buildDays(forecast, tz);
  const hourly = forecast.slice(0, 8);

  return (
    <div className="card-stack">
      <header className="hero">
        <div className="city">
          {current.name}
          {country ? `, ${country}` : ""}
        </div>
        <div className="hero-date">{longDate(current.dt, tz)}</div>
        <i className={`wi ${iconFor(condition.main, night)} hero-icon`} aria-hidden="true" />
        <div className="hero-temp">{Math.round(temp)}°</div>
        <div className="hero-cond">{condition.description}</div>
        <div className="hero-hl">
          H:{Math.round(temp_max)}°&nbsp;&nbsp;L:{Math.round(temp_min)}°
        </div>
      </header>

      <HourlyForecast items={hourly} timezone={tz} sunrise={sunrise} sunset={sunset} />

      <DailyForecast days={days} todayKey={dayKey(current.dt, tz)} timezone={tz} />

      <section className="grid">
        <Tile
          icon="wi-thermometer"
          label="Feels like"
          value={`${Math.round(feels_like)}°`}
          sub={feelsLikeNote(feels_like, temp)}
        />
        <Tile
          icon="wi-humidity"
          label="Humidity"
          value={`${humidity}%`}
          sub={`Dew point ${Math.round(dewPoint(temp, humidity))}°`}
        />
        <Tile icon="wi-strong-wind" label="Wind" value={`${windKmh} km/h`} sub={windSub} />
        <Tile
          icon="wi-barometer"
          label="Pressure"
          value={`${pressure} hPa`}
          sub={pressure >= 1013 ? "At or above standard" : "Below standard"}
        />
        <Tile
          icon="wi-cloud"
          label="Cloud cover"
          value={cloudAll === null ? "—" : `${cloudAll}%`}
          sub={cloudSub}
        />
        <Tile
          icon="wi-fog"
          label="Visibility"
          value={visibility === null ? "—" : `${(visibility / 1000).toFixed(1)} km`}
          sub={visibilitySub}
        />
        <Tile icon="wi-sunrise" label="Sunrise" value={formatTime(sunrise, tz)} />
        <Tile icon="wi-sunset" label="Sunset" value={formatTime(sunset, tz)} />
      </section>
    </div>
  );
};

export default Weathercard;
