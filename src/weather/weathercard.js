import React from "react";

// weather-icons class for each OpenWeatherMap "main" condition, day and night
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

// Shift a UTC unix time (seconds) into the city's local time
const toCityTime = (sec, timezone) => new Date((sec + timezone) * 1000);

const formatTime = (sec, timezone) => {
  const d = toCityTime(sec, timezone);
  return `${String(d.getUTCHours()).padStart(2, "0")}:${String(
    d.getUTCMinutes()
  ).padStart(2, "0")}`;
};

const Weathercard = ({
  temp,
  humidity,
  pressure,
  weathermood,
  description,
  name,
  speed,
  country,
  sunrise,
  sunset,
  dt,
  timezone,
}) => {
  // Without data yet, the card renders empty
  if (weathermood === undefined) {
    return null;
  }

  const hasTimes = dt !== undefined && sunrise !== undefined && sunset !== undefined;
  const isNight = hasTimes && (dt < sunrise || dt > sunset);

  const [dayIcon, nightIcon] = ICONS[weathermood] || ["wi-day-sunny", "wi-night-clear"];
  const weatherIcon = isNight ? nightIcon : dayIcon;

  // Next sun event: sunrise at night, sunset during the day
  const nextEvent = isNight ? "Sunrise" : "Sunset";
  const nextEventTime = hasTimes
    ? formatTime(isNight ? sunrise : sunset, timezone)
    : "--:--";

  const localDate = hasTimes
    ? toCityTime(dt, timezone).toLocaleString("en-GB", { timeZone: "UTC" })
    : "";

  return (
    <>
      <article className="widget">
        <div className="weatherIcon">
          <i className={`wi ${weatherIcon}`}></i>
        </div>

        <div className="weatherInfo">
          <div className="temperature">
            <span>{temp}&deg;</span>
          </div>

          <div className="description">
            <div className="weatherCondition">{description || weathermood}</div>
            <div className="place">
              {name}, {country}
            </div>
          </div>
        </div>

        <div className="date"> {localDate} </div>

        {/* our 4column section  */}
        <div className="extra-temp">
          <div className="temp-info-minmax">
            <div className="two-sided-section">
              <p>
                <i className={`wi ${isNight ? "wi-sunrise" : "wi-sunset"}`}></i>
              </p>
              <p className="extra-info-leftside">
                {nextEventTime} <br />
                {nextEvent}
              </p>
            </div>

            <div className="two-sided-section">
              <p>
                <i className={"wi wi-humidity"}></i>
              </p>
              <p className="extra-info-leftside">
                {humidity} <br />
                Humidity
              </p>
            </div>
          </div>

          <div className="weather-extra-info">
            <div className="two-sided-section">
              <p>
                <i className={"wi wi-rain"}></i>
              </p>
              <p className="extra-info-leftside">
                {pressure} <br />
                Pressure
              </p>
            </div>

            <div className="two-sided-section">
              <p>
                <i className={"wi wi-strong-wind"}></i>
              </p>
              <p className="extra-info-leftside">
                {speed} <br />
                Speed
              </p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
};

export default Weathercard;
