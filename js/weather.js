// Importation du module d'affichage

import { displayWeather } from "./ui.js";

// Conseil d'arrosage selon la météo

function getWateringAdvice(weatherData) {
  let message = "Arrosage normal selon les besoins.";
  if (weatherData.precipitation > 0) {
    message = "Vérifier l’humidité du sol avant d’arroser.";
    return message;
  }
  if (weatherData.temperature_2m >= 30) {
    message = "Arroser tôt le matin si le sol est sec.";
    return message;
  }
  if (weatherData.wind_speed_10m >= 30) {
    message = "Éviter l’arrosage par aspersion";
    return message;
  }
  if (weatherData.temperature_2m <= 10) {
    message = "Réduire l’arrosage.";
    return message;
  } else {
    return message;
  }
}

// Récupération des coordonnées de la ville

async function getCoordinates(city) {
  const encodedCity = encodeURIComponent(city);

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodedCity}&count=1&language=fr`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Impossible de récupérer les coordonnées.");
  }
  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error("Ville introuvable.");
  }

  const cityData = {
    name: data.results[0].name,
    latitude: data.results[0].latitude,
    longitude: data.results[0].longitude,
  };

  return cityData;
}

// Récupération des données météo

async function getWeather(cityData) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${cityData.latitude}&longitude=${cityData.longitude}&current=temperature_2m,wind_speed_10m,precipitation,weather_code`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Impossible de charger les données météo.");
  }
  const data = await response.json();

  if (!data.current || Object.keys(data.current).length === 0) {
    throw new Error("Données météo indisponibles.");
  }
  return data.current;
}

// Sélection des éléments du formulaire

const weatherForm = document.querySelector("#weatherForm");
const cityInput = weatherForm.querySelector("#city");

// Récupération de la dernière ville recherchée

const lastCity = localStorage.getItem("floraDeskLastCity");

if (lastCity) {
  cityInput.value = lastCity;

}

// Gestion de la recherche météo

weatherForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!cityInput.value.trim()) {
    return;
  }
  const submitButton = document.querySelector("#submit-weather");
  const forecastMessage = document.querySelector("#forecast");

  // Chargement et affichage des données météo

  const city = cityInput.value.trim();

  try {
    submitButton.disabled = true;
    forecastMessage.textContent = "Chargement...";
    const coordinates = await getCoordinates(city);
    const weatherData = await getWeather(coordinates);

    const wateringAdvice = getWateringAdvice(weatherData);
    displayWeather(weatherData, coordinates, wateringAdvice);

    // Sauvegarde de la dernière ville

    localStorage.setItem("floraDeskLastCity", city);


    // Gestion des erreurs
  } catch (error) {
    forecastMessage.textContent = error.message;
  } finally {
    submitButton.disabled = false;
  }
});
 if (lastCity) {
  weatherForm.requestSubmit()
 }
