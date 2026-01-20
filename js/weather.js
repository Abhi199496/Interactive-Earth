// Weather API integration
async function updateWeather() {
  const apiKey = "YOUR_API_KEY"; // Replace with OpenWeatherMap key
  const city = "Gaya";
  const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
  const data = await res.json();
  console.log("Weather:", data.weather[0].main, data.main.temp);
  if (data.weather[0].main === "Rain") {
    window.earth.material.color.set("gray");
  }
}
updateWeather();