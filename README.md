# Creación y Consumo de APIs y Servicios Web

Práctica de Ingeniería Web

Estudiante: Carlos Correa

Página que consulta productos de la API DummyJSON y los muestra en una tabla.

## Cómo abrir

Abrir `index.html` en el navegador y presionar "Consultar productos". Se necesita internet.

## Archivos

- `index.html`: la página
- `estilos.css`: los estilos
- `app.js`: consulta la API
- `Respuestas.docx`: preguntas y conclusión
- `capturas`: la página y las pruebas en Postman

## Pruebas en Postman

| Método | Endpoint | Estado | Resultado |
|---|---|---|---|
| GET | /products?limit=5 | 200 | Lista de 5 productos |
| GET | /products/1 | 200 | Un producto |
| GET | /products/search?q=phone | 200 | Productos encontrados |
| GET | /products/999999 | 404 | El producto no existe |
| POST | /products/add | 201 | Devuelve el producto con id 195 |
| DELETE | /products/1 | 200 | Devuelve isDeleted: true |

Después del DELETE consulté otra vez el producto 1 y seguía ahí. El producto 195 dio 404. DummyJSON solo simula los cambios, no los guarda.

## Correcto y error

Con 200 la página muestra los productos. Con 404 el servidor sí responde, pero no encuentra el producto, y la página muestra un mensaje de error.
