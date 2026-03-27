const input = document.querySelector("input") as HTMLInputElement;
const historialDiv = document.querySelector("#historial") as HTMLDivElement;

input.addEventListener("keydown", (event) =>
{
    if (event.key == "Enter")
    {
        const busqueda = input.value;
        console.log("El ususario buscó: ", busqueda)
        historialDiv.textContent = "Ultima Busqueda: " + busqueda;
        input.value = "";
    }
   
}

);


