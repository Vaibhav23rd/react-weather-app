import React, { useEffect, useState } from "react";
import "./App.css";

//Get Key From https://openweathermap.org/
const API_KEY = "your_key"; 

export default function App() {
  const [weather, setWeather] = useState(null);
  const [temp, setTemp] = useState(null);
  const [city, setCity] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
        )
          .then((res) => res.json())
          .then((data) => {
            setWeather(data.weather[0].main);
            setTemp(data.main.temp);
            setCity(`${data.name}, ${data.sys.country}`);
          })
          .catch(() => setError("Failed to fetch weather"));
      },
      () => {
        setError("Location permission denied");
      }
    );
  }, []);

  const getIcon = () => {
    if (!weather) return "⏳";

    if (weather.includes("Rain")) return "🌧️";
    if (weather.includes("Cloud")) return "☁️";
    if (weather.includes("Mist") || weather.includes("Fog")) return "🌫️";
    if (weather.includes("Clear")) return "☀️";

    return "🌤️";
  };

  return (
    <div className="container">
      {error ? (
        <p className="message">{error}</p>
      ) : weather ? (
        <div className="card">
          <h2 className="city">{city}</h2>

          <div className="icon">{getIcon()}</div>

          <h1 className="temp">{temp}°C</h1>
        </div>
      ) : (
        <p className="message">Loading...</p>
      )}
    </div>
  );
}