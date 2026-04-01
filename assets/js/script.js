var searchBtn = document.getElementById("searchBtn");
var cityInput = document.getElementById("cityInput");
var errorMessage = document.getElementById("errorMessage");
var cityName = document.getElementById("cityName");
var temperature = document.getElementById("temperature");
var description = document.getElementById("description");
var feelsLike = document.getElementById("feelsLike");
var humidity = document.getElementById("humidity");
var windSpeed = document.getElementById("windSpeed");
var weatherIcon = document.getElementById("weatherIcon");
var loading = document.getElementById("loading");
var cityLinks = document.querySelectorAll(".city-link");

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    getWeather();
  }
});

for (var i = 0; i < cityLinks.length; i++) {
  cityLinks[i].addEventListener("click", function () {
    var selectedCity = this.getAttribute("data-city");
    cityInput.value = selectedCity;
    getWeather();
  });
}

function clearWeatherFields() {
  cityName.textContent = "";
  temperature.textContent = "";
  description.textContent = "";
  feelsLike.textContent = "";
  humidity.textContent = "";
  windSpeed.textContent = "";
  weatherIcon.src = "";
  weatherIcon.classList.add("hidden");
}

function getWeather() {
  var city = cityInput.value.trim();

  if (city === "") {
    errorMessage.textContent = "Please enter a city.";
    loading.classList.add("hidden");
    clearWeatherFields();
    return;
  }

  var url = "/.netlify/functions/weather?city=" + encodeURIComponent(city);

  loading.classList.remove("hidden");
  errorMessage.textContent = "";
  clearWeatherFields();

  fetch(url)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      loading.classList.add("hidden");
      console.log(data);

      if (!data || String(data.cod) !== "200") {
        errorMessage.textContent = data.message || "Something went wrong.";
        clearWeatherFields();
        return;
      }

      var temp = data.main.temp;
      var desc = data.weather[0].description;
      var feels = data.main.feels_like;
      var humid = data.main.humidity;
      var wind = data.wind.speed;
      var iconCode = data.weather[0].icon;

      cityName.textContent = data.name + ", " + data.sys.country;
      temperature.textContent = temp + "°C";
      description.textContent = desc.charAt(0).toUpperCase() + desc.slice(1);
      feelsLike.textContent = "Feels like: " + feels + "°C";
      humidity.textContent = "Humidity: " + humid + "%";
      windSpeed.textContent = "Wind speed: " + wind + " m/s";

      weatherIcon.src =
        "https://openweathermap.org/img/wn/" + iconCode + "@2x.png";
      weatherIcon.alt = desc;
      weatherIcon.classList.remove("hidden");

      errorMessage.textContent = "";
    })
    .catch(function (error) {
      loading.classList.add("hidden");
      console.log(error);
      errorMessage.textContent = "Something went wrong.";
      clearWeatherFields();
    });
}
