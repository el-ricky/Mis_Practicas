// Base de mi API
const urlApi = "https://salonestenex.b-corpsolutions.com/APIMobil/salas.php";

// Carpeta donde están las imágenes
const baseImagenes = "https://salonestenex.b-corpsolutions.com/img/";

// Cargar datos desde la API
const cargarSalones = () => {
  fetch(urlApi)
    .then((respuesta) => respuesta.json())
    .then((salones) => {
      console.log("Datos recibidos:", salones);
      mostrarSalones(salones);
    })
    .catch((error) => {
      console.error("Error al cargar los salones:", error);
      alert("Hubo un error al cargar los datos. Revisa la consola.");
    });
};

// Mostrar tarjetas
const mostrarSalones = (salones) => {

  const contenedor = document.getElementById("contenedor-salones");
  contenedor.innerHTML = "";

  salones.forEach((salon) => {

    const tarjeta = document.createElement("div");

    tarjeta.classList.add("practice-card");

    const archivoImagen = salon.imageUrl;

    // Construimos la URL para la imagen
    const imagenFinal = baseImagenes + encodeURIComponent(archivoImagen);

    tarjeta.innerHTML = `
      <img 
        src="${imagenFinal}"
        alt="${salon.name}"
        width="100%"

        style="object-fit: cover; 
        height: 180px; 
        border-radius: 6px;"
      >

      <h3 class="practice-title">${salon.name}</h3>

      <p>${salon.description}</p>

      <p><strong> Capacidad:</strong> ${salon.capacity}</p>
      <p><strong> Precio:</strong> $${salon.price}</p>
    `;

    contenedor.appendChild(tarjeta);
  });
};