const formInput = document.querySelector("#plantForm")
formInput.addEventListener("submit", (event) =>{
    event.preventDefault()
    const nameSelect = formInput.querySelector("#name")
    const scientificNameSelect = formInput.querySelector("#scientificName")
    const plantCategorySelect = formInput.querySelector("#plant-category")
    const expositionSelect = formInput.querySelector("#exposition")
    const quantitySelect = formInput.querySelector("#quantity")
    const priceSelect = formInput.querySelector("#price")
    const wateringSelect = formInput.querySelector("#watering")
    const imageSelect = formInput.querySelector("#image")
    // console.log(nameSelect.value,"nameSelect");
    // console.log(scientificNameSelect.value,"scientificNameSelect");
    // console.log(plantCategorySelect.value,"plantCategorySelect");
    // console.log(expositionSelect.value,"expositionSelect");
    // console.log(quantitySelect.value,"quantitySelect");
    // console.log(priceSelect.value,"priceSelect");
    // console.log(wateringSelect.value,"wateringSelect");
    // console.log(imageSelect.value,"imageSelect");



    
})
