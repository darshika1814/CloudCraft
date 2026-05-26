const API = "https://cloudcraft.onrender.com";

const box = document.querySelector(".weather-box");
const btn = document.getElementById("searchBtn");

const name = document.getElementById("cityName");
const temp = document.getElementById("temperature");
const weather = document.getElementById("weather");
const feelslike = document.getElementById("feelslike");
const humidity = document.getElementById("humidity");
const windspeed = document.getElementById("windspeed");
const visibility = document.getElementById("visibility");
const pressure = document.getElementById("pressure");
const sunrise = document.getElementById("Sunrise");
const sunset = document.getElementById("Sunset");
const tempMinMax = document.getElementById("temp_min_max");
const timezone = document.getElementById("timezone");

btn.addEventListener("click", async () => {

    const city = document.getElementById("city").value.trim();
    if (!city) {
        box.innerHTML = "<strong>❌ Please enter a city name</strong>";
        return;
    }

    btn.innerHTML = "Searching...";
    btn.disabled = true;

    try {

        const res = await fetch(`${API}/weather/${city}`);
        const data = await res.json();
        if (res.ok) {
            name.innerHTML = `<strong>City:</strong> ${data.city}`;
            temp.innerHTML = `<strong>Temperature:</strong> ${data.temp} °C`;
            weather.innerHTML = `<strong>Condition:</strong> ${data.weather}`;
            feelslike.innerHTML = `<strong>Feels Like:</strong> ${data.feels_like} °C`;
            tempMinMax.innerHTML = `<strong>Min / Max:</strong> ${data.temp_min} °C / ${data.temp_max} °C`;
            humidity.innerHTML = `<strong>Humidity:</strong> ${data.humidity}%`;
            windspeed.innerHTML = `<strong>Wind Speed:</strong> ${data.wind_speed} m/s`;
            visibility.innerHTML = `<strong>Visibility:</strong> ${data.visibility} m`;
            pressure.innerHTML = `<strong>Pressure:</strong> ${data.pressure} hPa`;
            sunrise.innerHTML = `<strong>Sunrise:</strong> ${new Date(data.sunrise * 1000).toLocaleTimeString()}`;
            sunset.innerHTML = `<strong>Sunset:</strong> ${new Date(data.sunset * 1000).toLocaleTimeString()}`;
            timezone.innerHTML = `<strong>Timezone:</strong> UTC ${data.timezone / 3600}`;

        } else {
            box.innerHTML = `<strong>❌ ${data.detail}</strong>`;
        }

    } catch (error) {
        box.innerHTML = "<strong>❌ Server Connection Failed</strong>";
    }

    finally {
        btn.innerHTML = "Search";
        btn.disabled = false;
    }
});

const cityInput = document.getElementById("city");
cityInput.addEventListener("keydown", (event) => {
    if(event.key === "Enter"){
        btn.click();
    }
});