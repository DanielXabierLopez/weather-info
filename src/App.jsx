import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherList from "./components/WeatherList";
import "./App.css";

function App() {
  const [city, setCity] = useState("Madrid");
  const [weatherData, setWeatherData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=es`
        );

        if (!response.ok) {
          throw new Error("Ciudad no encontrada");
        }

        const data = await response.json();

        // Una predicción por día (las de las 12:00)
        const dailyForecast = data.list.filter((item) =>
          item.dt_txt.includes("12:00:00")
        );

        setWeatherData(dailyForecast);
        setError("");
      } catch (err) {
        setWeatherData([]);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city, API_KEY]);

  return (
    <div className="app">
      <h1>🌦 Weather Info</h1>

      <p className="city-title">
        Pronóstico para: <strong>{city}</strong>
      </p>

      <SearchBar setCity={setCity} />

      {loading && (
        <p className="status">
          Cargando información meteorológica...
        </p>
      )}

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      {!loading && weatherData.length > 0 && (
        <WeatherList weatherData={weatherData} />
      )}
    </div>
  );
}

export default App;
