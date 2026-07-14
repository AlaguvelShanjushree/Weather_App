import { useState } from "react";
import { useEffect } from "react";
import WeatherCard from "./WeatherCard";
import "./App.css";
function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]=useState("")
  const [history, setHistory] = useState([]);
  useEffect(() => {
    console.log("Weather state changed");
    console.log(weather);
  }, [weather]);

  const searchWeather = async () => {
    if(city.trim()===""){
      setError("Enter a city");
      return;
    }
    try{
      setLoading(true);
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=7e5e76f1724c290ce32c2b0ab8b08979&units=metric`);
      const data = await response.json();
      if (data.cod !== 200) {
        setError(data.message);
        setWeather(null);
       }
      else{
        setError("");
        setWeather(data);
        setHistory([...new Set([...history, city])]);
      }
    }
    catch{
      setError("Something went Wrong");
    }
    finally{
      setLoading(false);
    }
  };
  return (
    <div className="container">
      <h1>Weather App</h1>

      <input
        type="text"
        placeholder="Enter City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            searchWeather();
          }
        }}
      />
      
      <button onClick={searchWeather}>
      Search
      </button>

      <p>You typed: {city}</p>
      {error && <p>{error}</p>}
      {loading && <p>Loading...</p>}
      {weather && <WeatherCard weather={weather}/>}  
      


      <h3>Recent Searches</h3>
      
      <div>
        {history.map((item, index) => (
          <button
            key={index}
            style={{ margin: "5px" }}
            onClick={() => setCity(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;