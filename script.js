async function getWeather() {
    const city = document.getElementById("cityInput").value;
    const resultBox = document.getElementById("weatherResult");

    if (city === "") {
        resultBox.innerHTML = `<p style="color:red;">Please enter a city name.</p>`;
        return;
    }

    const apiURL = `http://api.weatherapi.com/v1/current.json?key=69160661ad334d68bdf144102252411&q=${city}&aqi=yes`;

    try {
        const response = await fetch(apiURL);
        const data = await response.json();

        if (data.error) {
            resultBox.innerHTML = `<p style="color:red;">${data.error.message}</p>`;
            return;
        }

        resultBox.innerHTML = `
            <h3>${data.location.name}, ${data.location.country}</h3>
            <img class="weather-icon" src="https:${data.current.condition.icon}" alt="Weather Icon">
            <h1>${data.current.temp_c}°C</h1>
            <p>${data.current.condition.text}</p>
            <p>Humidity: ${data.current.humidity}%</p>
            <p>Wind: ${data.current.wind_kph} km/h</p>
        `;
    } 
    catch (error) {
        resultBox.innerHTML = `<p style="color:red;">Error fetching weather data.</p>`;
    }
}
