import { describeWeather } from "../hooks/useWeather";

export default function WeatherCard({ city, weather }) {
  const [description, icon] = describeWeather(weather.weather_code);
  const details = [
    { label: "Feels like", value: `${Math.round(weather.apparent_temperature)}°C`, icon: "🌡️" },
    { label: "Humidity", value: `${weather.relative_humidity_2m}%`, icon: "💧" },
    { label: "Wind speed", value: `${weather.wind_speed_10m} km/h`, icon: "💨" },
    { label: "Precipitation", value: `${weather.precipitation} mm`, icon: "🌧️" }
  ];

  return (
    <section className="weather-card" aria-live="polite">
      <div className="weather-topline">
        <div>
          <p className="eyebrow">CURRENT WEATHER</p>
          <h2>{city.name}, {city.country}</h2>
        </div>
        <span className="live-pill"><span /> Live data</span>
      </div>
      <div className="main-weather">
        <div className="weather-emoji" aria-hidden="true">{icon}</div>
        <div>
          <div className="temperature">{Math.round(weather.temperature_2m)}<span>°C</span></div>
          <p className="weather-description">{description}</p>
        </div>
      </div>
      <div className="weather-details">
        {details.map((item) => (
          <div className="detail-tile" key={item.label}>
            <span className="detail-icon">{item.icon}</span>
            <span className="detail-label">{item.label}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
      <p className="updated-at">Updated: {new Date(weather.time).toLocaleString()}</p>
    </section>
  );
}
