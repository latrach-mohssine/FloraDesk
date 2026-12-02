import { isImageValid } from "./validation.js";

const formInput = document.querySelector("#plantForm");
const nameSelect = formInput.querySelector("#name");
const scientificNameSelect = formInput.querySelector("#scientificName");
const plantCategorySelect = formInput.querySelector("#plant-category");
const expositionSelect = formInput.querySelector("#exposition");
const quantitySelect = formInput.querySelector("#quantity");
const priceSelect = formInput.querySelector("#price");
const wateringSelect = formInput.querySelector("#watering");
const imageSelect = formInput.querySelector("#image");

const nameErrorSelectError = formInput.querySelector("#name-error");
const scientificNameSelectError = formInput.querySelector("#scientificName-error");
const plantCategorySelectError = formInput.querySelector("#category-error");
const expositionSelectError = formInput.querySelector("#exposition-error");
const quantitySelectError = formInput.querySelector("#quantity-error");
const priceSelectError = formInput.querySelector("#price-error");
const wateringSelectError = formInput.querySelector("#watering-error");
const imageSelectError = formInput.querySelector("#image-error");
const buttonAjouter = formInput.querySelector(".primary");

const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ' -]{1,39}$/;
const quantityRegex = /^\d+$/;
const priceRegex = /^\d+(?:[.,]\d{1,2})?$/;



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
    (isImageValid(image))
  );
}
buttonAjouter.disabled = !isFormValid();
formInput.addEventListener("input", (event) => {
  const value = event.target.value.trim();
  const id = event.target.id;
  console.log(id);

  switch (id) {
    case "name":
      if (!nameRegex.test(value)) {
        nameErrorSelectError.textContent =
          "Nom invalide (2 à 40 caractères, sans chiffres).";
      } else {
        nameErrorSelectError.textContent = "";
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
 buttonAjouter.disabled = !isFormValid();
});



export function initPlantForm(oneAddPlant) {
  formInput.addEventListener("submit", (event) => {
     event.preventDefault();
     if(!isFormValid()){
        return
     }

     const newPlant = {
         
      
      "name": nameSelect.value.trim(),
      "scientificName": scientificNameSelect.value.trim(),
      "category": plantCategorySelect.value,
      "exposition": expositionSelect.value,
      "watering": wateringSelect.value,
      "quantity": Number(quantitySelect.value),
      "price": Number(priceSelect.value.trim().replace(",",".")),
      "image": imageSelect.value
    }
     const added= oneAddPlant(newPlant)
     if (!added) {
        nameErrorSelectError.textContent = "Cette plante existe déjà.";
        nameSelect.focus()
        return
     }

     formInput.reset()
     buttonAjouter.disabled =!isFormValid()
     formInput.closest("dialog").close()
  })
}
