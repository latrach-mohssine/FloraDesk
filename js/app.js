import { showRefrenceCount , showprixCount , showValeurTotalPrix , desplayCreatures} from "./ui.js";

console.log("hello");
const respons = await fetch("./data/plants.json")

const data= await respons.json()
console.log(data.plants)
showRefrenceCount(data)
showprixCount(data)
showValeurTotalPrix(data)
desplayCreatures(data)