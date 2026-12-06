import {   displayWeather, } from "./ui.js";
 function getWateringAdvice(weatherData) {

let message = "Arrosage normal selon les besoins."
if (weatherData.precipitation>0) {

  message = "Vérifier l’humidité du sol avant d’arroser."
  return message;
}
if (weatherData.temperature_2m>=30) {

  message = "Arroser tôt le matin si le sol est sec."
  return message;
}
if (weatherData.wind_speed_10m>=30) {

  message = "Éviter l’arrosage par aspersion"
  return message;
}
if (weatherData.temperature_2m<=10) {

  message = "Réduire l’arrosage."
  return message;
}else {

  return message; 
}

}

async function getCoordinates(city) {
  const encodedCity = encodeURIComponent(city);

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodedCity}&count=1&language=fr`;
  console.log(url);
  const response = await fetch(url);
  //
  if (!response.ok) {
    throw new Error("Impossible de charger les weather.");
  }
  const datas = await response.json();

  if (!datas.results || datas.results.length === 0) {
    throw new Error("Ville introuvable.");
  }
  //  console.log(datas.results[0])
  const cityData = {
    name: datas.results[0].name,
    latitude: datas.results[0].latitude,
    longitude: datas.results[0].longitude,
  };

  return cityData;
}

async function getWeather(cityData) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${cityData.latitude}&longitude=${cityData.longitude}&current=temperature_2m,wind_speed_10m,precipitation,weather_code`
console.log(url)
const response = await fetch(url)
if (!response.ok) {
    throw new Error("Impossible de charger les weather.")
}
 const datas = await response.json();

 if (!datas.current  || Object.keys(datas.current).length === 0)  {
    throw new Error("Données météo indisponibles.");
  }
  return datas.current
}

const weatherForm = document.querySelector("#weatherForm");
 const inputValue = weatherForm.querySelector("#city");
const lastCity = localStorage.getItem("floraDeskLastCity");

if (lastCity) {
    inputValue.value = lastCity;
}

weatherForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const inputValue = weatherForm.querySelector("#city");
  if (!inputValue.value.trim()) {
    return;
  }
  const buttonSubmet = document.querySelector("#submit-weather")
  const erorParagraph = document.querySelector("#forecast");
  const city = inputValue.value.trim();
  try {
buttonSubmet.disabled = true
   erorParagraph.textContent = "Chargement...";
    const coordinates = await getCoordinates(city);
    const weatherData = await getWeather(coordinates);
     
console.table(weatherData, coordinates);
const result =  getWateringAdvice(weatherData)
   displayWeather(weatherData, coordinates , result)
   localStorage.setItem("floraDeskLastCity", city);
  } catch (error) {
    erorParagraph.textContent = error.message;
  }finally{
    buttonSubmet.disabled = false
  }

});
