import React, { useState, useEffect, useCallback } from "react";
import Weathercard from "./weathercard";
import { isNight, themeClass } from "./utils";
import "./style.css";

const API_KEY = "0f9a42f60ffbb81b1ae6afa51aa5aacc";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

const Temp = () => {
  const [searchValue, setSearchValue] = useState("Japan");
  const [weather, setWeather] = useState(null); // { current, forecast }
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [errorMsg, setErrorMsg] = useState("");

  const getWeatherInfo = useCallback(async (city) => {
    const query = encodeURIComponent(city.trim());
    if (!query) return;

    setStatus("loading");
    try {
      const [currentRes, forecastRes] = await Promise.all([
        fetch(`${BASE_URL}/weather?q=${query}&units=metric&appid=${API_KEY}`),
        fetch(`${BASE_URL}/forecast?q=${query}&units=metric&appid=${API_KEY}`),
      ]);

      const current = await currentRes.json();
      if (!currentRes.ok) {
        throw new Error(`Could not load weather: ${current.message || "unknown error"}`);
      }

      // Forecast is optional: show current conditions even if it fails
      const forecast = forecastRes.ok ? await forecastRes.json() : { list: [] };

      setWeather({ current, forecast: forecast.list || [] });
      setStatus("ready");
    } catch (error) {
      setErrorMsg(error.message);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    getWeatherInfo("Japan");
  }, [getWeatherInfo]);

  let theme = "theme-default";
  if (weather) {
    const { current } = weather;
    const night = isNight(current.dt, current.timezone, current.sys.sunrise, current.sys.sunset);
    theme = themeClass(current.weather[0].main, night);
  }

  return (
    <div className={`screen ${theme}`}>
      <form
        className="search"
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          getWeatherInfo(searchValue);
        }}>
        <input
          type="search"
          placeholder="Search city"
          aria-label="City name"
          autoFocus
          id="search"
          className="searchTerm"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
        <button className="searchButton" type="submit">
          Search
        </button>
      </form>

      {status === "loading" && <p className="status">Loading weather…</p>}
      {status === "error" && <p className="status error">{errorMsg}</p>}

      {weather && <Weathercard current={weather.current} forecast={weather.forecast} />}
    </div>
  );
};

export default Temp;
