async function getWeather() {

  const city = document.getElementById("city").value;

  const apiKey = "8494b29de40c1000a283f238b6b276dc";

  const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {

    const response = await fetch(url);

    const data = await response.json();

    document.getElementById("cityName").innerText =
      data.name;

    document.getElementById("temperature").innerText =
      `${data.main.temp}°C`;

    document.getElementById("description").innerText =
      data.weather[0].description;

    document.getElementById("humidity").innerText =
      `Humidity: ${data.main.humidity}%`;

    document.getElementById("wind").innerText =
      `Wind Speed: ${data.wind.speed} km/h`;

    const icon = data.weather[0].icon;

    const iconUrl =
      `https://openweathermap.org/img/wn/${icon}@2x.png`;

    document.getElementById("weatherIcon").src =
      iconUrl;

  } catch (error) {

    alert("City not found!");

  }

}