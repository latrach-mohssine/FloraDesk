import { showRefrenceCount , showprixCount , showValeurTotalPrix , desplayCreatures} from "./ui.js";
import { initPlantForm } from "./form.js";

// console.log("hello");

const savedPlants = localStorage.getItem("floraDeskPlants")
let data;
try {
    if (savedPlants === null) {
    const respons = await fetch("./data/plants.json")
    if(!respons.ok){
        throw new
        Error("Impossible de charger les plantes.")
    }
   data= await respons.json()
}else{
    data = JSON.parse(savedPlants)
}
initPlantForm(addPlant)
console.log(data.plants)
showRefrenceCount(data)
showprixCount(data)
showValeurTotalPrix(data)
desplayCreatures(data)

}  catch (error) {
  document.querySelector("#cards").textContent =
    "Impossible de charger les plantes.";
  console.error(error);
}

function addPlant(newPlant) {
    const nameToCheck = newPlant.name.trim().toLocaleLowerCase()
    const alreadyExists = data.plants.some(plant =>plant.name.trim().toLocaleLowerCase() === nameToCheck)
    if (alreadyExists) {
        return false
    }
    const ids = data.plants.map(plant =>Number(plant.id.replace("plt-","")))
    const nextNumber = Math.max(0, ...ids)+1
   
    newPlant.id = `plt-${String(nextNumber).padStart(3,"0")}`
    console.log(newPlant)
    data.plants.push(newPlant)
   
    localStorage.setItem("floraDeskPlants", JSON.stringify(data))
    console.log(data.plants)
showRefrenceCount(data)
showprixCount(data)
showValeurTotalPrix(data)
desplayCreatures(data)
return true
}


