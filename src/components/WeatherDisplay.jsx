import React from "react";

const WeatherDisplay = ({ weatherData }) => {
  if (!weatherData) return null;

  const { temp_C, humidity, weatherDesc } = weatherData.current_condition[0];

  return (
    <div className="weather-display">
      <h2>{weatherData.nearest_area[0].areaName[0].value}</h2>
      <p>Temperature: {temp_C}°C</p>
      <p>Humidity: {humidity}%</p>
      <p>Description: {weatherDesc[0].value}</p>
    </div>
  );
};

export default WeatherDisplay;
