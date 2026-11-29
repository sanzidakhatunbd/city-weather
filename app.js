const apiKey = "83b954fdfd455cb60c42e81737a99f68";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector("#search input")
const searchBtn = document.querySelector("#search button")

const weatherIcon = document.querySelector("#weather-icon")

const heroImage = document.querySelector("#hero-image")

async function weatherCheck(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if (response.status === 404) {
        document.querySelector("#error").style.display = "block";
        document.querySelector("#weather").style.display = "none";
    }

    let data = await response.json();

    document.querySelector("#city").innerHTML = data.name;
    document.querySelector("#temp").innerHTML = Math.round(data.main.temp) + "&deg;C";
    document.querySelector("#humidity").innerHTML = data.main.humidity + "%";
    document.querySelector("#wind").innerHTML = data.wind.speed + "km/h";

    if (data.weather[0].main === "Clouds") {
        weatherIcon.src = "./assets/cloud.png";
        heroImage.style.backgroundImage = "url('./assets/cloud.png')";
    }
    else if (data.weather[0].main === "Clear") {
        weatherIcon.src = "./assets/clear.webp";
        heroImage.style.backgroundImage = "url('./assets/clear.webp')";
    }
    else if (data.weather[0].main === "Drizzle") {
        weatherIcon.src = "./assets/drizzle.png";
        heroImage.style.backgroundImage = "url('./assets/drizzle.png')";
    }
    else if (data.weather[0].main === "Mist") {
        weatherIcon.src = "./assets/mist.png";
        heroImage.style.backgroundImage = "url('./assets/mist.png')";
    }
    else if (data.weather[0].main === "Rain") {
        weatherIcon.src = "./assets/rain.png";
        heroImage.style.backgroundImage = "url('./assets/rain.png')";
    }
    else if (data.weather[0].main === "Snow") {
        weatherIcon.src = "./assets/snow.png";
        heroImage.style.backgroundImage = "url('./assets/snow.png')";
    }
    document.querySelector("#weather").style.display = "block";
    document.querySelector("#error").style.display = "none";
}
searchBtn.addEventListener("click", () => {
    weatherCheck(searchBox.value);
});

searchBox.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        weatherCheck(searchBox.value);
    }
});
