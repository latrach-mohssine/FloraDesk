// Importation du module de validation

import { isImageValid } from "./validation.js";

// Sélection des champs du formulaire

const formInput = document.querySelector("#plantForm");
const nameSelect = formInput.querySelector("#name");
const scientificNameSelect = formInput.querySelector("#scientificName");
const plantCategorySelect = formInput.querySelector("#plant-category");
const expositionSelect = formInput.querySelector("#exposition");
const quantitySelect = formInput.querySelector("#quantity");
const priceSelect = formInput.querySelector("#price");
const wateringSelect = formInput.querySelector("#watering");
const imageSelect = formInput.querySelector("#image");

// Sélection des messages d'erreur

const nameError = formInput.querySelector("#name-error");
const plantCategorySelectError = formInput.querySelector("#category-error");
const expositionSelectError = formInput.querySelector("#exposition-error");
const quantitySelectError = formInput.querySelector("#quantity-error");
const priceSelectError = formInput.querySelector("#price-error");
const wateringSelectError = formInput.querySelector("#watering-error");
const imageSelectError = formInput.querySelector("#image-error");
const submitButton = formInput.querySelector(".primary");

// Expressions régulières (Regex)

const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ' -]{1,39}$/;
const quantityRegex = /^\d+$/;
const priceRegex = /^\d+(?:[.,]\d{1,2})?$/;

// Vérification de la validité du formulaire

function isFormValid() {
  const price = priceSelect.value.trim();
  const image = imageSelect.value.trim();

  return (
    nameRegex.test(nameSelect.value.trim()) &&
    plantCategorySelect.value !== "" &&
    expositionSelect.value !== "" &&
    quantityRegex.test(quantitySelect.value.trim()) &&
    priceRegex.test(price) &&
    Number(price.replace(",", ".")) > 0 &&
    wateringSelect.value !== "" &&
    isImageValid(image)
  );
}
submitButton.disabled = !isFormValid();

// Validation en temps réel

formInput.addEventListener("input", (event) => {
  const value = event.target.value.trim();
  const id = event.target.id;


  switch (id) {
    case "name":
      if (!nameRegex.test(value)) {
        nameError.textContent =
          "Nom invalide (2 à 40 caractères, sans chiffres).";
      } else {
        nameError.textContent = "";
      }

      break;
    case "plant-category":
      if (value === "") {
        plantCategorySelectError.textContent = "Choisissez une catégorie.";
      } else {
        plantCategorySelectError.textContent = "";
      }
      break;
    case "exposition":
      if (value === "") {
        expositionSelectError.textContent = "Choisissez une exposition.";
      } else {
        expositionSelectError.textContent = "";
      }
      break;
    case "quantity":
      if (!quantityRegex.test(value)) {
        quantitySelectError.textContent =
          "Entrez un entier supérieur ou égal à 0.";
      } else {
        quantitySelectError.textContent = "";
      }
      break;
    case "price":
      if (!priceRegex.test(value) || Number(value.replace(",", ".")) <= 0) {
        priceSelectError.textContent =
          "Prix supérieur à 0, avec 2 décimales maximum.";
      } else {
        priceSelectError.textContent = "";
      }
      break;
    case "watering":
      if (value === "") {
        wateringSelectError.textContent =
          "Choisissez une fréquence d’arrosage.";
      } else {
        wateringSelectError.textContent = "";
      }
      break;
    case "image":
      if (isImageValid(value)) {
        imageSelectError.textContent = "";
      } else {
        imageSelectError.textContent = "Entrez un lien d’image valide.";
      }
      break;

    default:
      break;
  }
  submitButton.disabled = !isFormValid();

});

// Gestion de la soumission du formulaire

export function initPlantForm(onAddPlant, data, saveAndRefreshPlants) {
  formInput.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!isFormValid()) {
      return;
    }

// Récupération des données du formulaire

    const newPlant = {
      name: nameSelect.value.trim(),
      scientificName: scientificNameSelect.value.trim(),
      category: plantCategorySelect.value,
      exposition: expositionSelect.value,
      watering: wateringSelect.value,
      quantity: Number(quantitySelect.value),
      price: Number(priceSelect.value.trim().replace(",", ".")),
      image: imageSelect.value,
    };
    const editId = formInput.dataset.editId;

// Ajout d'une nouvelle plante

    if (!editId) {
      const added = onAddPlant(newPlant);
      if (!added) {
        nameError.textContent = "Cette plante existe déjà.";
        nameSelect.focus();
        return;
      }
      formInput.reset();
      submitButton.disabled = !isFormValid();

      formInput.closest("dialog").close();
    } else {

// Modification d'une plante existante

      const plantIndex = data.plants.findIndex((n) => n.id === editId);
      if (plantIndex === -1) {
        return;
      }

// Vérification des doublons

      const nameToCheck = nameSelect.value.trim().toLocaleLowerCase();
      const alreadyExists = data.plants.some(
        (plant) =>
          plant.name.trim().toLocaleLowerCase() === nameToCheck &&
          plant.id !== data.plants[plantIndex].id,
      );
      if (alreadyExists) {
        nameError.textContent = "Cette plante existe déjà.";
        nameSelect.focus();
        return;
      }
    
// Mise à jour des données de la plante

      data.plants[plantIndex].name = nameSelect.value.trim();
      data.plants[plantIndex].scientificName = scientificNameSelect.value.trim();
      data.plants[plantIndex].category = plantCategorySelect.value;
      data.plants[plantIndex].exposition = expositionSelect.value;
      data.plants[plantIndex].watering = wateringSelect.value;
      data.plants[plantIndex].quantity = Number(quantitySelect.value);
      data.plants[plantIndex].price = Number(
        priceSelect.value.trim().replace(",", "."),
      );
      data.plants[plantIndex].image = imageSelect.value;

// Sauvegarde et réinitialisation du formulaire

      saveAndRefreshPlants(data);
      formInput.reset();
      submitButton.disabled = !isFormValid();
      delete formInput.dataset.editId;
      formInput.closest("dialog").close();
    }
  });
}

// Préremplissage du formulaire de modification

export function fillPlantForm(plant) {
  nameSelect.value = plant.name;
  scientificNameSelect.value = plant.scientificName;
  plantCategorySelect.value = plant.category;
  expositionSelect.value = plant.exposition;
  quantitySelect.value = plant.quantity;
  priceSelect.value = plant.price;
  wateringSelect.value = plant.watering;
  imageSelect.value = plant.image;
  submitButton.disabled = false;
  formInput.dataset.editId = plant.id;

}
