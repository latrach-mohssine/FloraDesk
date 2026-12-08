// Nombre de références

export function showReferenceCount(data) {
  const container = document.querySelector("#refs");
  const number = data.plants.length;
  container.textContent = `${number}`;
}

// Valeur totale du stock

export function showStockValue(data) {
  const container = document.querySelector("#value");
  const number = data.plants.reduce(
    (sum, value) => sum + value.quantity * value.price,
    0,
  );
  container.textContent = `${number}`;
}

// Quantité totale en stock

export function showTotalQuantity(data) {
  const container = document.querySelector("#units");

  const valour = data.plants.reduce((sum, value) => sum + value.quantity, 0);

  container.textContent = `${valour}`;
}

// Affichage des cartes des plantes

export function displayPlants(datas) {
  const template = document.querySelector("#card");
  const container = document.querySelector("#cards");
  const vide = document.querySelector("#notice");

// Gestion des résultats vides

  if (datas.plants.length === 0) {
    vide.textContent = "Aucune plante trouvée.";
  } else {
    vide.textContent = "";
  }
  container.innerHTML = "";

// Création des cartes à partir du template

  datas.plants.forEach((data) => {
    const article = template.content.firstElementChild.cloneNode(true);
    article.dataset.id = `${data.id}`;
    const img = article.querySelector("img");
    const span = article.querySelector(".badge");
    const P_scientificName = article.querySelector(".latin");
    const P_category = article.querySelector(".eyebrow");
    const P_prix_unites = article.querySelector(".stats");
    const span_quantity = P_prix_unites.querySelector("span");
    const b_price = P_prix_unites.querySelector("b");
    const names = article.querySelector("h3");
    span_quantity.textContent = `${data.quantity} unités`;
    b_price.textContent = `${data.price} DH`;
    img.alt = data.name;
    img.src = data.image;
    P_category.textContent = data.category;
    P_scientificName.textContent = data.scientificName;

// Gestion du stock critique

    if (data.quantity <= 5) {
      span.hidden = false;
    } else {
      span.hidden = true;
    }
    names.textContent = data.name;

    container.append(article);
  });
}

// Affichage des données météo

export function displayWeather(weatherData, coordinates, result) {
  const nameCity = document.querySelector("#forecast");
  const advice = document.querySelector("#advice");
  const temperature = document.querySelector("#temperature");
  const wind = document.querySelector("#wind");
  const rain = document.querySelector("#rain");
  nameCity.textContent = coordinates.name;
  temperature.textContent = weatherData.temperature_2m + " °C";
  wind.textContent = weatherData.wind_speed_10m + " km/h";
  rain.textContent = weatherData.precipitation + " mm";
  advice.textContent = result;
}







// export function name(params) {
//   console.log("Bienvenue " + params)
// }