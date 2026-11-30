import { v4 as uuidv4 } from "uuid";
import WeatherCard from "./WeatherCard";

function WeatherList({ weatherData }) {
  return (
    <div className="weather-grid">
      {weatherData.map((item) => (
        <WeatherCard
          key={uuidv4()}
          weather={item}
        />
      ))}
    </div>
  );
}

export default WeatherList;