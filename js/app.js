document.addEventListener("DOMContentLoaded", () => {
    cargarCategorias();

    document.getElementById("categorias").addEventListener("change", (e) => {
        cargarRecetas(e.target.value);
    });
});

let recetasGlobal = [];
function cargarCategorias() {
    fetch("https://dummyjson.com/recipes")
        .then(res => res.json())
        .then(data => {
            recetasGlobal = data.recipes;
            const listaCategorias = document.getElementById("categorias");
            listaCategorias.innerHTML = "";
            const categorias = [...new Set(
                recetasGlobal.flatMap(receta => receta.mealType)
            )];
            categorias.forEach(categoria => {
                const option = document.createElement("option");
                option.value = categoria;
                option.textContent = categoria;
                listaCategorias.appendChild(option);
            });
            cargarRecetas(categorias[0]);
        });
}

function cargarRecetas(categoria) {
    const listaProductos = document.getElementById("listaProductos");
    listaProductos.innerHTML = "";
    const recetasFiltradas = recetasGlobal.filter(receta =>
        receta.mealType.includes(categoria)
    );
    recetasFiltradas.forEach(receta => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
            <img src="${receta.image}" alt="${receta.name}" class="img">
            <div class="contenido">
                <h3>${receta.name}</h3>
                <p><strong>Dificultad:</strong> ${receta.difficulty}</p>
                <p><strong>Tiempo:</strong> ${receta.cookTimeMinutes} min</p>
                <p><strong>Cocina:</strong> ${receta.cuisine}</p>
            </div>
        `;
        listaProductos.appendChild(card);
    });
}