function WeatherCard({ weather }) {
  const icon = weather.weather[0].icon;

  const date = new Date(weather.dt_txt);

  return (
    <article className="card">
      <h2>
        {date.toLocaleDateString("es-ES", {
          weekday: "long",
          day: "numeric",
          month: "long",
        })}
      </h2>

      <img
        src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
        alt={weather.weather[0].description}
      />

      <h3>
        {Math.round(weather.main.temp)}°C
      </h3>

      <p>{weather.weather[0].description}</p>

      <p>
        Sensación:
        {" "}
        {Math.round(weather.main.feels_like)}°C
      </p>

      <p>
        Humedad:
        {" "}
        {weather.main.humidity}%
      </p>
    </article>
  );
}

export default WeatherCard;
