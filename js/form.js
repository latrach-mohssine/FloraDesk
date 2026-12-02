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
const scientificNameSelectError = formInput.querySelector(
  "#scientificName-error",
);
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
const imageRegex =
  /^https?:\/\/[^/\s?#]+\/[^\s?#]*\.(?:jpg|jpeg|png|webp|gif)$/i;
const array = [8, 2, 3, 4, 5, 6, 7];
const arrayGood = [1, 1, 1, 1, 1, 1, 1];

formInput.addEventListener("input", (event) => {
  const value = event.target.value;
  const id = event.target.id;
  console.log(id);

  switch (id) {
    case "name":
      if (!nameRegex.test(event.target.value)) {
        nameErrorSelectError.textContent =
          "Nom invalide (2 à 40 caractères, sans chiffres).";
        array[0] = 9;
      } else {
        nameErrorSelectError.textContent = "";
        array[0] = 1;
      }

      break;
    case "plant-category":
      if (value === "") {
        plantCategorySelectError.textContent = "Choisissez une catégorie.";
        array[1] = 9;
      } else {
        plantCategorySelectError.textContent = "";
        array[1] = 1;
      }
      break;
    case "exposition":
      if (value === "") {
        expositionSelectError.textContent = "Choisissez une exposition.";
        array[2] = 9;
      } else {
        expositionSelectError.textContent = "";
        array[2] = 1;
      }
      break;
    case "quantity":
      if (!quantityRegex.test(value)) {
        quantitySelectError.textContent =
          "Entrez un entier supérieur ou égal à 0.";
        array[3] = 9;
      } else {
        quantitySelectError.textContent = "";
        array[3] = 1;
      }
      break;
    case "price":
      if (!priceRegex.test(value)) {
        priceSelectError.textContent =
          "Prix supérieur à 0, avec 2 décimales maximum.";
        array[4] = 9;
      } else {
        priceSelectError.textContent = "";
        array[4] = 1;
      }
      break;
    case "watering":
      if (value === "") {
        wateringSelectError.textContent =
          "Choisissez une fréquence d’arrosage.";
        array[5] = 9;
      } else {
        wateringSelectError.textContent = "";
        array[5] = 1;
      }
      break;
    case "image":
      if (value === "" || imageRegex.test(value)) {
        imageSelectError.textContent = "Entrez un lien d’image valide.";
        array[6] = 9;
      } else {
        imageSelectError.textContent = "";
        array[6] = 1;
      }
      break;

    default:
      break;
  }
  console.log(array);
  if (array === arrayGood) {
    buttonAjouter.disabled = true;
  } else {
    buttonAjouter.disabled =false ;
  }
});
// nameSelect.addEventListener("input",(event)=>{
//     // console.log(event.target.value)
//    const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ' -]{1,39}$/

// })

formInput.addEventListener("submit", (event) => {
  event.preventDefault();
  const nameSelect = formInput.querySelector("#name");
  const scientificNameSelect = formInput.querySelector("#scientificName");
  const plantCategorySelect = formInput.querySelector("#plant-category");
  const expositionSelect = formInput.querySelector("#exposition");
  const quantitySelect = formInput.querySelector("#quantity");
  const priceSelect = formInput.querySelector("#price");
  const wateringSelect = formInput.querySelector("#watering");
  const imageSelect = formInput.querySelector("#image");
});
