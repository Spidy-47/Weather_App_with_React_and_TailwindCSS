import { useState } from "react";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city) return;

    try {
      const res = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=yes`
      );

      const data = await res.json();

     
      if (data.error) {
        setError("City not found. Please try again.");
        setWeather(null);
        return;
      }

      setWeather(data);
      setError("");
    } catch {
      setError("Error fetching weather data.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-cyan-500">
      <div className="bg-white p-6 rounded-xl shadow-xl w-80 text-center">
        <h2 className="text-2xl font-bold mb-4">Weather App</h2>

        <input
          type="text"
          className="w-full px-3 py-2 border rounded mb-3"
          placeholder="Enter City Name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          onClick={fetchWeather}
        >
          Get Weather
        </button>

        {error && <p className="text-red-500 mt-2">{error}</p>}

        {weather && (
          <div className="mt-4 text-gray-700">
            <h3 className="text-xl font-semibold mb-2">
              Weather in {weather.location.name}
            </h3>
            <p>🌡 Temp: {weather.current.temp_c}°C</p>
            <p>🌥 {weather.current.condition.text}</p>
            <p>💨 Wind: {weather.current.wind_kph} Km/h</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
