
import React, { useState, useEffect } from "react";
import WeatherDisplay from "./components/WeatherDisplay";
import "./styles.css";

const App = () => {
  const [city, setCity] = useState("Chennai");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchWeather = async () => {
      setLoading(true);
      setError("");
      try {
        // wttr.in free API
        const response = await fetch(
          `https://wttr.in/${city}?format=j1`,
          { signal: controller.signal }
        );

        if (!response.ok) throw new Error("City not found");

        const data = await response.json();
        setWeatherData(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
          setWeatherData(null);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();

    return () => controller.abort(); // cleanup if city changes or unmount
  }, [city]);

  const handleChange = (e) => setCity(e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();
    // triggers useEffect via city state
  };

  return (
    <div className="app-container">
      <h1>Weather Dashboard</h1>

      <form onSubmit={handleSubmit} className="city-form">
        <input
          type="text"
          value={city}
          onChange={handleChange}
          placeholder="Enter city name"
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && <WeatherDisplay weatherData={weatherData} />}
    </div>
  );
};

export default App;
