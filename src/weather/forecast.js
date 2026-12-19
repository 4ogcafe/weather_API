import React from "react";
import { iconFor, isNight, formatHour, weekday } from "./utils";

export const HourlyForecast = ({ items, timezone, sunrise, sunset }) => (
  <section className="panel">
    <h2 className="panel-title">Hourly forecast</h2>
    <div className="hourly-scroll">
      {items.map((item) => {
        const night = isNight(item.dt, timezone, sunrise, sunset);
        const pop = Math.round((item.pop || 0) * 100);
        return (
          <div className="hour" key={item.dt}>
            <span className="hour-time">{formatHour(item.dt, timezone)}</span>
            <i className={`wi ${iconFor(item.weather[0].main, night)} hour-icon`} aria-hidden="true" />
            <span className="hour-pop">{pop > 0 ? `${pop}%` : ""}</span>
            <span className="hour-temp">{Math.round(item.main.temp)}°</span>
          </div>
        );
      })}
    </div>
  </section>
);

export const DailyForecast = ({ days, todayKey, timezone }) => {
  if (!days.length) return null;

  const weekMin = Math.min(...days.map((d) => d.min));
  const weekMax = Math.max(...days.map((d) => d.max));
  const span = weekMax - weekMin || 1;

  return (
    <section className="panel">
      <h2 className="panel-title">5-day forecast</h2>
      {days.map((d) => {
        const left = ((d.min - weekMin) / span) * 100;
        const width = ((d.max - d.min) / span) * 100;
        return (
          <div className="day-row" key={d.key}>
            <span className="day-name">{d.key === todayKey ? "Today" : weekday(d.dt, timezone)}</span>
            <i className={`wi ${iconFor(d.main, false)} day-icon`} aria-hidden="true" />
            <span className="day-min">{Math.round(d.min)}°</span>
            <div className="range">
              <div
                className="range-fill"
                style={{ left: `${left}%`, width: `${Math.max(width, 4)}%` }}
              />
            </div>
            <span className="day-max">{Math.round(d.max)}°</span>
          </div>
        );
      })}
    </section>
  );
};
