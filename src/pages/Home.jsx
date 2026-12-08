import { useState } from "react";
import WeatherCard from "../components/WeatherCard";
import useWeather from "../hooks/useWeather";
import { cities } from "../data/cities";

export default function Home() {
  const [selectedCity, setSelectedCity] = useState(cities[0]);
  const { weather, loading, error } = useWeather(selectedCity);

  return (
    <div className="home-page">
      <section className="hero">
        <p className="eyebrow">YOUR WEATHER, MADE SIMPLE</p>
        <h1>What's the weather<br /><span>like today?</span></h1>
        <p className="hero-copy">A quick look at the weather in your favourite cities around the world.</p>
        <label className="select-label" htmlFor="city-select">Choose a city</label>
        <select
          id="city-select"
          className="city-select"
          value={selectedCity.name}
          onChange={(event) => setSelectedCity(cities.find((city) => city.name === event.target.value))}
        >
          {cities.map((city) => (
            <option value={city.name} key={city.name}>{city.name}, {city.country}</option>
          ))}
        </select>
      </section>

      {loading && <div className="message-card"><span className="loader" /> Loading weather for {selectedCity.name}...</div>}
      {error && <div className="message-card error-message" role="alert">{error} Please check your internet connection and try again.</div>}
      {weather && !loading && <WeatherCard city={selectedCity} weather={weather} />}
    </div>
  );
}
