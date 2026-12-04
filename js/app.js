import {
  
  showRefrenceCount,
  showprixCount,
  showValeurTotalPrix,
  desplayCreatures,
} from "./ui.js";
import { initPlantForm, aficherModifierSelect } from "./form.js";

// console.log("hello");

function savedPlantsNew(dataplants) {
  localStorage.setItem("floraDeskPlants", JSON.stringify(dataplants));
  showRefrenceCount(dataplants);
  showprixCount(dataplants);
  showValeurTotalPrix(dataplants);
  desplayCreatures(dataplants);
}
const savedPlants = localStorage.getItem("floraDeskPlants");
let data;
try {
  if (savedPlants === null) {
    const respons = await fetch("./data/plants.json");
    if (!respons.ok) {
      throw new Error("Impossible de charger les plantes.");
    }
    data = await respons.json();
  } else {
    data = JSON.parse(savedPlants);
  }

  initPlantForm(addPlant, data, savedPlantsNew);
  console.log(data.plants);
  showRefrenceCount(data);
  showprixCount(data);
  showValeurTotalPrix(data);
  desplayCreatures(data);

  const modifier = document.querySelector("#cards");
  modifier.addEventListener("click", (event) => {
    if (!event.target.closest('[data-action="edit"]')) {
      return;
    }
    const article = event.target.closest("article"); //#edit-plants
    const id = article.dataset.id;
    //  console.log(id);
    const dataSelected = data.plants.find((value) => value.id === id);
    console.log(dataSelected);
    aficherModifierSelect(dataSelected);
  });
 
} catch (error) {
  document.querySelector("#cards").textContent =
    "Impossible de charger les plantes.";
  console.error(error);
}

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
  console.log(newPlant);
  data.plants.push(newPlant);
  savedPlantsNew(data);

  return true;
}

function supremerPlant(data, findIndex) {
  const confirmation = confirm("Voulez-vous vraiment supprimer cette plante ?");
  if (confirmation) {
    data.plants.splice(findIndex, 1);
    savedPlantsNew(data);
  } else {
    return;
  }
}
const article = document.querySelector("#cards");
article.addEventListener("click", (event) => {
  if (!event.target.closest('[data-action="delete"]')) {
    return;
  }

  const article = event.target.closest("article"); //#edit-plants
  const id = article.dataset.id;
  const findInex = data.plants.findIndex((value) => value.id === id);
  if (findInex === -1) {
    return;
  }
  //  console.log(id);
  supremerPlant(data, findInex);
});
