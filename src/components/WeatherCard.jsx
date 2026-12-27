import { useState } from "react";

const options = {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
};

export default function WeatherCard({ weatherData }) {
  const [isCelsius, setIsCelsius] = useState(true);

  const toggleTemperature = () => {
    setIsCelsius(!isCelsius);
  };

  const renderTemperature = (temperature) => {
    if (isCelsius) {
      //convert in celsius
      return Math.round(temperature);
    } else {
      //convert in fahrenheit
      return Math.round((temperature * 9/ 5)  + 32);
    }
  };
  return (
    <>
      {weatherData && (
        <>
        
          <h2 className="city">{weatherData.name}</h2>
          <div className="date">
            {new Date(weatherData.dt * 1000).toLocaleDateString(
              "en-US",
              options,
            )}
          </div>
        
          <div className="weather-details">
            <div className="temperature">
                <span className="value">{renderTemperature(weatherData.main.temp)}</span>
                <span className="temp-unit" onClick={toggleTemperature}>
                {isCelsius ? "°C" : "°F"}
              </span>
                 <span className="label">Temperature</span>
            </div>

            <div className="wind-speed">
              <span className="value">{weatherData.wind.speed}</span>
              <span className="unit">m/s</span>
              <span className="label">Wind-Speed</span>
            </div>
          </div>
          <p className="description">
            {weatherData.weather[0].description.toUpperCase()}
          </p>
        </>
      )}
    </>
  );
}
