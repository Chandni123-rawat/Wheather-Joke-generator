let api = '9718114920ab4115a8633744252408';
let btn = document.querySelector(".show");
btn.addEventListener("click", async () => {
  const city = document.querySelector(".enter").value;
  if (!city) {
    alert("Please enter a city name!");
    return;
  }

  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${api}&q=${city}&aqi=yes`
    );
    const data = await response.json();

    const { location: { name, country }, current: { temp_c, humidity, condition } } = data;
    const { text, icon } = data;

    const infoBox = document.querySelector(".weather-info");
    infoBox.style.display = "block";

    document.querySelector(".city").innerText = `📍 ${name}, ${country}`;
    document.querySelector(".temp").innerText = `${temp_c}°C`;
    document.querySelector(".desc").innerText = `☁️ ${text}`;
    document.querySelector(".humidity").innerText = `💧 Humidity: ${humidity}%`;

  } catch (error) {
    alert("City not found!");
  }
});
