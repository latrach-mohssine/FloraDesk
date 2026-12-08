// Importation des modules

import {
  showReferenceCount,
  showTotalQuantity,
  showStockValue,
  displayPlants,
} from "./ui.js";
import { initPlantForm, fillPlantForm } from "./form.js";

// Sauvegarde et mise à jour de l'affichage

function saveAndRefreshPlants(dataplants) {
  localStorage.setItem("floraDeskPlants", JSON.stringify(dataplants));




  showReferenceCount(dataplants);
  showTotalQuantity(dataplants);
  showStockValue(dataplants);
  displayPlants(dataplants);
}

// Chargement des plantes

const savedPlants = localStorage.getItem("floraDeskPlants");

let data;
try {
  if (savedPlants === null) {
    const response = await fetch("./data/plants.json");
    if (!response.ok) {
      throw new Error("Impossible de charger les plantes.");
    }
    data = await response.json();
  } else {
    data = JSON.parse(savedPlants);
  }

  // Initialisation du formulaire et affichage

  initPlantForm(addPlant, data, saveAndRefreshPlants);
  showReferenceCount(data);
  showTotalQuantity(data);
  showStockValue(data);
  displayPlants(data);

  // Modification d'une plante

  const cardsContainer = document.querySelector("#cards");
  cardsContainer.addEventListener("click", (event) => {
    if (!event.target.closest('[data-action="edit"]')) {
      return;
    }
    const article = event.target.closest("article");
    const id = article.dataset.id;
    const selectedPlant = data.plants.find((value) => value.id === id);
    fillPlantForm(selectedPlant);
  });
} catch (error) {
  document.querySelector("#cards").textContent =
    "Impossible de charger les plantes.";
  console.error(error);
}

// Ajout d'une plante

function addPlant(newPlant) {
  const nameToCheck = newPlant.name.trim().toLocaleLowerCase();
  const alreadyExists = data.plants.some(
    (plant) => plant.name.trim().toLocaleLowerCase() === nameToCheck,
  );
  if (alreadyExists) {
    return false;
  }
  const ids = data.plants.map((plant) => Number(plant.id.replace("plt-", "")));
  const nextNumber = Math.max(0, ...ids) + 1;

  newPlant.id = `plt-${String(nextNumber).padStart(3, "0")}`;
  data.plants.push(newPlant);
  saveAndRefreshPlants(data);

  return true;
}

// Suppression d'une plante

function deletePlant(data, findIndex) {
  const confirmation = confirm("Voulez-vous vraiment supprimer cette plante ?");
  if (confirmation) {
    data.plants.splice(findIndex, 1);
    saveAndRefreshPlants(data);
  } else {
    return;
  }
}
const article = document.querySelector("#cards");
article.addEventListener("click", (event) => {
  if (!event.target.closest('[data-action="delete"]')) {
    return;
  }

  const article = event.target.closest("article");
  const id = article.dataset.id;
  const plantIndex = data.plants.findIndex((value) => value.id === id);
  if (plantIndex === -1) {
    return;
  }
  deletePlant(data, plantIndex);
});

// Sélection des éléments de filtrage

const search = document.querySelector("#search");
const category = document.querySelector("#category");
const order = document.querySelector("#order");
const count = document.querySelector("#count");

let searchInput = "";
let categoryInput = "";
let orderInput = "original";

// Gestion des événements de filtrage

search.addEventListener("input", (ev) => {
  searchInput = ev.target.value.toLowerCase().trim();
  const filteredPlants = applyFilters(searchInput, categoryInput, orderInput);
  displayPlants(filteredPlants);
  count.textContent = `${filteredPlants.plants.length} résultats`;
});
category.addEventListener("change", (ev) => {
  categoryInput = ev.target.value;
  const arr = applyFilters(searchInput, categoryInput, orderInput);
  displayPlants(arr);
  count.textContent = `${arr.plants.length} résultats`;
});
order.addEventListener("change", (ev) => {
  orderInput = ev.target.value;
  const arr = applyFilters(searchInput, categoryInput, orderInput);
  displayPlants(arr);
  count.textContent = `${arr.plants.length} résultats`;
});

// Recherche et filtrage

function applyFilters(searchInput, categoryInput, orderInput) {
  const result = {
    plants: data.plants.filter((item) => {
      if (
        (item.name.toLowerCase().includes(searchInput) ||
          item.scientificName.toLowerCase().includes(searchInput)) &&
        item.category.includes(categoryInput)
      ) {
        return true;
      }
    }),
  };

  // Tri des plantes

  if (orderInput === "original") {
    return result;
  }

  if (orderInput === "name:1") {
    return {
      plants: result.plants.sort((a, b) => a.name.localeCompare(b.name)),
    };
  }
  if (orderInput === "name:-1") {
    return {
      plants: result.plants.sort((a, b) => b.name.localeCompare(a.name)),
    };
  }
  if (orderInput === "price:1") {
    return { plants: result.plants.sort((a, b) => a.price - b.price) };
  }
  if (orderInput === "price:-1") {
    return { plants: result.plants.sort((a, b) => b.price - a.price) };
  }
  if (orderInput === "quantity:1") {
    return { plants: result.plants.sort((a, b) => a.quantity - b.quantity) };
  }
  if (orderInput === "quantity:-1") {
    return { plants: result.plants.sort((a, b) => b.quantity - a.quantity) };
  }
}





// name("mouhssine")