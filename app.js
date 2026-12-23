// Partes de la página que vamos a usar
const mensaje = document.getElementById("mensaje");
const tabla = document.getElementById("tabla");

// Pide los datos a la API. Recibe la dirección (url) que se quiere consultar
async function consultar(url) {
  mensaje.textContent = "Cargando...";
  tabla.textContent = ""; // borra las filas anteriores

  try {
    const respuesta = await fetch(url); // si no se pone método, es GET

    // fetch no falla solo con un 404, por eso hay que revisarlo
    if (!respuesta.ok) {
      mensaje.textContent = "Error: el servidor respondió " + respuesta.status;
      return;
    }

    const datos = await respuesta.json(); // convierte el JSON a objeto
    mostrar(datos.products);
    mensaje.textContent = "Productos encontrados: " + datos.products.length;
  } catch (error) {
    // Aquí llega si no hay internet o no se pudo conectar
    mensaje.textContent = "Error: no se pudo conectar con el servicio";
  }
}

// Crea una fila por cada producto
function mostrar(productos) {
  for (const producto of productos) {
    const fila = document.createElement("tr");
    agregarCelda(fila, producto.title);
    agregarCelda(fila, producto.category);
    agregarCelda(fila, "$" + producto.price);
    tabla.appendChild(fila);
  }
}

// textContent pone el dato como texto, no como HTML
function agregarCelda(fila, texto) {
  const celda = document.createElement("td");
  celda.textContent = texto;
  fila.appendChild(celda);
}

// Qué hace cada botón
document.getElementById("btnConsultar").addEventListener("click", function () {
  consultar("https://dummyjson.com/products?limit=5");
});

document.getElementById("btnError").addEventListener("click", function () {
  consultar("https://dummyjson.com/products/999999");
});
