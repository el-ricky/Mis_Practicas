window.addEventListener("load", () => {
    cargarProductos();
    const form= document.getElementById("form-busqueda");
    form.addEventListener("submit", buscarProducto);
});

function cargarProductos() {
    fetch('https://dummyjson.com/products?limit=10')
        .then(res => res.json())
        .then(data => {
            mostrarProductos(data.products);
        })
}

function buscarProducto(e) {
    e.preventDefault(); //evitar recarga del form
    const texto= document.getElementById("input-busqueda").value.trim();
    if(texto===""){
        cargarProductos();//si no hay texto, se vuelve a mostrar todo
        return;
    }
    fetch('https://dummyjson.com/products/search?q='+texto)
        .then(res => res.json())
        .then(data=>{
            mostrarProductos(data.products);
        });
        
}


function mostrarProductos(productos) {
    const contenedor = document.querySelector(".contenedor-productos");
    contenedor.innerHTML = ""; // limpiar contenido

    productos.forEach(producto => {
        contenedor.innerHTML += `
    <div class="producto"  onclick="mostrarDetalleProducto(${producto.id})">
    <h3>${producto.title}</h3> 
    <br>
    <img src="${producto.thumbnail}" alt="${producto.title}">
    <br>
    <p><strong> Precio: </strong> $${producto.price}</p> 
    <p><strong> Categoria: </strong> ${producto.category}</p>
    <p><strong> Rating </strong>: ${producto.rating}</p>
      </div>
    `;
    });
}

function mostrarDetalleProducto(id) {
    fetch(`https://dummyjson.com/products/${id}`)
        .then(res => res.json())
        .then(producto => {
            const contenedor = document.querySelector(".contenedor-productos");

            // Construir HTML de información básica
            let detalleHTML = `
                <div class="detalle-producto">
                    <div class="detalle-img">
                        <img src="${producto.thumbnail}" alt="${producto.title}">
                    </div>

                    <div class="detalle-info">
                        <h2>${producto.title}</h2>
                        <p>${producto.description}</p>
                        <p><strong>Precio:</strong> $${producto.price}</p>
                        <p><strong>Marca:</strong> ${producto.brand}</p>

                        <div class="acciones">
                            <button class="btn-comprar">Comprar</button>
                            <button class="btn-regresar" onclick="cargarProductos()">Regresar</button>
                        </div>

                        <div class="reviews-section">
                            <h3>Opiniones</h3>
            `;

            // Recorrer las opiniones con forEach
            producto.reviews.forEach(review => {
                detalleHTML += `
                    <div class="review-item">
                        <p><strong>${review.reviewerName}</strong></p>
                        <p>${review.comment}</p>
                        <p class="review-date">${new Date(review.date).toLocaleDateString()}</p>
                    </div>
                `;
            });

            // Cerrar los divs
            detalleHTML += `</div> </div> </div>`;

            contenedor.innerHTML = detalleHTML;
        });
}