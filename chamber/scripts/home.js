const currentTemp = document.querySelector("#current-temp");
const weatherDesc = document.querySelector("#weather-desc");
const forecastContainer = document.querySelector("#forecast");
const spotlightsContainer = document.querySelector("#spotlights");

const apiKey = "05cc61e5a98a98b4eeceed85961eb7f2";
const lat = 6.5244;
const lon = 3.3792;

async function getWeather() {
  try {
    const currentURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
    const forecastURL = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

    const currentResponse = await fetch(currentURL);
    const forecastResponse = await fetch(forecastURL);

    if (!currentResponse.ok || !forecastResponse.ok) {
      throw new Error("Weather data not available");
    }

    const currentData = await currentResponse.json();
    const forecastData = await forecastResponse.json();

    currentTemp.textContent = `${Math.round(currentData.main.temp)}°C`;
    weatherDesc.textContent = currentData.weather[0].description;

    displayForecast(forecastData.list);
  } catch (error) {
    currentTemp.textContent = "Unavailable";
    weatherDesc.textContent = "Weather information could not be loaded.";
    forecastContainer.innerHTML = "<p>Forecast unavailable.</p>";
    console.error(error);
  }
}

function displayForecast(forecastList) {
  forecastContainer.innerHTML = "";

  const dailyForecasts = forecastList
    .filter(item => item.dt_txt.includes("12:00:00"))
    .slice(0, 3);

  dailyForecasts.forEach(day => {
    const date = new Date(day.dt_txt);
    const forecastItem = document.createElement("p");

    forecastItem.innerHTML = `
      <strong>${date.toLocaleDateString("en-US", { weekday: "long" })}:</strong>
      ${Math.round(day.main.temp)}°C
    `;

    forecastContainer.appendChild(forecastItem);
  });
}

async function getSpotlights() {
  try {
    const response = await fetch("data/members.json");

    if (!response.ok) {
      throw new Error("Member data not available");
    }

    const members = await response.json();

    const qualifiedMembers = members.filter(member => member.membership === 2 || member.membership === 3);
    const shuffledMembers = qualifiedMembers.sort(() => Math.random() - 0.5);
    const selectedMembers = shuffledMembers.slice(0, 3);

    displaySpotlights(selectedMembers);
  } catch (error) {
    spotlightsContainer.innerHTML = "<p>Spotlights are currently unavailable.</p>";
    console.error(error);
  }
}

function getMembershipName(level) {
  if (level === 3) return "Gold Member";
  if (level === 2) return "Silver Member";
  return "Member";
}

function displaySpotlights(members) {
  spotlightsContainer.innerHTML = "";

  members.forEach(member => {
    const card = document.createElement("section");
    card.classList.add("spotlight");

    card.innerHTML = `
      <img src="images/${member.image}" alt="${member.name} logo" width="180" height="120" loading="lazy">
      <h3>${member.name}</h3>
      <p>${member.description}</p>
      <p><strong>Address:</strong> ${member.address}</p>
      <p><strong>Phone:</strong> ${member.phone}</p>
      <p><strong>Level:</strong> ${getMembershipName(member.membership)}</p>
      <a href="${member.website}" target="_blank" rel="noopener">Visit Website</a>
    `;

    spotlightsContainer.appendChild(card);
  });
}

getWeather();
getSpotlights();


