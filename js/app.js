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
const search  = document.querySelector("#search")
const category  = document.querySelector("#category")
const order  = document.querySelector("#order")
const count  = document.querySelector("#count")

let searchInput= ""
let categoryInput= ""
let orderInput= "original"
  // debugger;
search.addEventListener('input', ev => {
  searchInput =ev.target.value.toLowerCase().trim()
  const arr =  applyFilters(searchInput, categoryInput, orderInput)
   desplayCreatures(arr);
count.textContent = `${arr.plants.length} résultats`;
})
category.addEventListener('change', ev => {
     categoryInput = ev.target.value
    const arr =  applyFilters(searchInput, categoryInput, orderInput)
   desplayCreatures(arr);
count.textContent = `${arr.plants.length} résultats`;
})
order.addEventListener('change', ev => {
    orderInput  = ev.target.value
   const arr =  applyFilters(searchInput, categoryInput, orderInput)
   desplayCreatures(arr);
count.textContent = `${arr.plants.length} résultats`;
})
function applyFilters(searchInput, categoryInput, orderInput) {
  // debugger;
console.log(searchInput, categoryInput, orderInput)
const result= {"plants": data.plants.filter((item) => {
  if (((item.name.toLowerCase().includes(searchInput))|| (item.scientificName.toLowerCase().includes(searchInput))) && (item.category.includes(categoryInput)) ) {
    return true
  }
  
} )}

if (orderInput === "original") {
  console.log(result)
  return result
}  

if (orderInput === "name:1") {
  // console.log((result.sort((a, b) =>a.name.localeCompare(b.name) )));
  
return { "plants": result.plants.sort((a, b) =>a.name.localeCompare(b.name) )}
}
if (orderInput === "name:-1") {
return { "plants": result.plants.sort((a, b) =>b.name.localeCompare(a.name) )}
}
if (orderInput === "price:1") {
return  { "plants": result.plants.sort((a, b) =>a.price - (b.price) )}
}
if (orderInput === "price:-1") {
return  { "plants": result.plants.sort((a, b) =>b.price - (a.price) )}
}
if (orderInput === "quantity:1") {
return { "plants": result.plants.sort((a, b) =>a.quantity - (b.quantity) )}
}
if (orderInput === "quantity:-1") {
return  { "plants": result.plants.sort((a, b) =>b.quantity - (a.quantity) )}
}

}


