import React, { useState } from "react";

const App = () => {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);

  async function getData() {
    const apiData = await fetch(getApi(city));
    const data = await apiData.json();
    setWeatherData(data);
  }

  function getWeather() {
    if (city.trim().length == 0) {
      alert("city is empty");
      return;
    }
    getData();
  }
  return (
    <div>
      <input
        onChange={(event) => {
          setCity(event.target.value);
        }}
        type="text"
      />
      <button onClick={getWeather}>Add</button>

      <h1>{weatherData?.current?.feelslike_c}</h1>
    </div>
  );
};

function getApi(city) {
  return `https://api.weatherapi.com/v1/current.json?key=ed8c37818a944c29adf40311232510&q=${city}`;
}

export default App;
