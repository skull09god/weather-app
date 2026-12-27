import { useState, useEffect } from 'react';
import './App.css';
import WeatherForm from './components/WeatherForm';
import WeatherCard from './components/WeatherCard';

function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async (searchCity = city) => {
    if (!searchCity.trim()) return;

    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(searchCity.trim())}&appid=${import.meta.env.VITE_APP_API_KEY}&units=metric`);


      if (!response.ok) {
        throw new Error(response.status === 404 ? "City not found" : "Failed to fetch weather");
      }

      const data = await response.json();
      setWeatherData(data);
    } catch (err) {
      setError(err.message || "An error occurred while fetching weather data.");
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (city) fetchWeather();
  }, []);

  // Determine the background class using both temperature and weather condition
  const getBackgroundClass = () => {
    if (!weatherData) return "app";

    const temp = weatherData.main.temp;
    const condition = weatherData.weather[0].main.toLowerCase();

    if (temp <= 5 || condition.includes("snow")) {
      return "app snow";
    }
    if (condition.includes("rain") || condition.includes("drizzle") || condition.includes("thunderstorm")) {
      return "app rain";
    }
    if (condition.includes("mist") || condition.includes("fog") || condition.includes("haze")) {
      return "app mist";
    }
    if (condition.includes("cloud") || temp < 18) {
      return "app cloudy";
    }
    return "app"; // Defaults to warm.jpg
  };

  return (
    <div className={getBackgroundClass()}>
      <main className="main">
        <div className="searchbox">
          <WeatherForm city={city} setCity={setCity} fetchWeather={fetchWeather} />

          {loading && <div className="status">Loading...</div>}
          {error && <div className="error">Error: {error}</div>}
          {!loading && !error && weatherData && <WeatherCard weatherData={weatherData} />}
        </div>
      </main>
    </div>
  );
}

export default App;
