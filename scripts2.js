var input = document.querySelector("input");
var historialDiv = document.querySelector("#historial");
input.addEventListener("keydown", function (event) {
    if (event.key == "Enter") {
        var busqueda = input.value;
        console.log("El ususario buscó: ", busqueda);
        historialDiv.textContent = "Ultima Busqueda: " + busqueda;
        input.value = "";
    }
});
