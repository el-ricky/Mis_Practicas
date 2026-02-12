const API = 'https://data.police.uk/api';

window.addEventListener("load", () => {
    cargarFuerzas();
    cargarFuerzaEspecifica();
    cargarOficiales();
    cargarCategorias();
});

// 1  Fuerzas policiales (Primeras 10)
function cargarFuerzas() {
    fetch(`${API}/forces`)
        .then(res => res.json())
        .then(fuerzas => {
            mostrarFuerzas(fuerzas.slice(0, 10));
        });
}

function mostrarFuerzas(fuerzas) {
    let html = '';
    fuerzas.forEach(f => {
        html += `
            <div class="tarjeta" onclick="verDetalleFuerza('${f.id}')">
                <h3>${f.name}</h3>
                <p>ID: ${f.id}</p>
            </div>
        `;
    });
    document.getElementById('lista-fuerzas').innerHTML = html;
}

function verDetalleFuerza(id) {
    fetch(`${API}/forces/${id}`)
        .then(res => res.json())
        .then(fuerza => {
            document.getElementById('contenido-fuerza').innerHTML = `
                <h3>${fuerza.name}</h3>
                <div class="info-detalle">
                    <div class="item-detalle">
                        <strong>ID:</strong>
                        <p>${fuerza.id}</p>
                    </div>
                    ${fuerza.description ? `
                        <div class="item-detalle">
                            <strong>Descripción:</strong>
                            <p>${fuerza.description}</p>
                        </div>
                    ` : ''}
                    ${fuerza.url ? `
                        <div class="item-detalle">
                            <strong>Sitio web:</strong>
                            <p><a href="${fuerza.url}" target="_blank">${fuerza.url}</a></p>
                        </div>
                    ` : ''}
                    ${fuerza.telephone ? `
                        <div class="item-detalle">
                            <strong>Teléfono:</strong>
                            <p>${fuerza.telephone}</p>
                        </div>
                    ` : ''}
                </div>
            `;
            
            ocultarSecciones();
            document.getElementById('detalle-fuerza').classList.remove('oculto');
        });
}

// 2. fuerzas especificas
function cargarFuerzaEspecifica() {
    fetch(`${API}/forces/leicestershire`)
        .then(res => res.json())
        .then(fuerza => {
            mostrarFuerzaEspecifica([fuerza]);
        });
}

function mostrarFuerzaEspecifica(fuerzas) {
    let html = '';
    fuerzas.forEach(f => {
        html += `
            <div class="tarjeta" onclick="verDetalleFuerzaEspecifica()">
                <h3>${f.name}</h3>
                <p>ID: ${f.id}</p>
                <p>Click para ver detalles</p>
            </div>
        `;
    });
    document.getElementById('lista-fuerza-especifica').innerHTML = html;
}

function verDetalleFuerzaEspecifica() {
    fetch(`${API}/forces/leicestershire`)
        .then(res => res.json())
        .then(f => {
            document.getElementById('contenido-fuerza-especifica').innerHTML = `
                <h3>${f.name}</h3>
                <div class="info-detalle">
                    <div class="item-detalle">
                        <strong>ID:</strong>
                        <p>${f.id}</p>
                    </div>
                    ${f.description ? `
                        <div class="item-detalle">
                            <strong>Descripción:</strong>
                            <p>${f.description}</p>
                        </div>
                    ` : ''}
                    ${f.url ? `
                        <div class="item-detalle">
                            <strong>Sitio web:</strong>
                            <p><a href="${f.url}" target="_blank">${f.url}</a></p>
                        </div>
                    ` : ''}
                    ${f.telephone ? `
                        <div class="item-detalle">
                            <strong>Teléfono:</strong>
                            <p>${f.telephone}</p>
                        </div>
                    ` : ''}
                    ${f.engagement_methods ? `
                        <div class="item-detalle">
                            <strong>Métodos de contacto:</strong>
                            <p>${f.engagement_methods.map(m => m.type).join(', ')}</p>
                        </div>
                    ` : ''}
                </div>
            `;
            
            ocultarSecciones();
            document.getElementById('detalle-fuerza-especifica').classList.remove('oculto');
        });
}

// 3 oficiales superiores
function cargarOficiales() {
    fetch(`${API}/forces/leicestershire/people`)
        .then(res => res.json())
        .then(oficiales => {
            mostrarOficiales(oficiales.slice(0, 5));
        });
}

function mostrarOficiales(oficiales) {
    let html = '';
    oficiales.forEach((o, index) => {
        html += `
            <div class="tarjeta" onclick="verDetalleOficial(${index})">
                <h3>${o.name}</h3>
                <p>${o.rank}</p>
            </div>
        `;
    });
    document.getElementById('lista-oficiales').innerHTML = html;
}

function verDetalleOficial(index) {
    fetch(`${API}/forces/leicestershire/people`)
        .then(res => res.json())
        .then(oficiales => {
            const o = oficiales[index];
            document.getElementById('contenido-oficial').innerHTML = `
                <h3>${o.name}</h3>
                <div class="info-detalle">
                    <div class="item-detalle">
                        <strong>Rango:</strong>
                        <p>${o.rank}</p>
                    </div>
                    ${o.bio ? `
                        <div class="item-detalle">
                            <strong>Biografía:</strong>
                            <p>${o.bio}</p>
                        </div>
                    ` : ''}
                    ${o.contact_details ? `
                        <div class="item-detalle">
                            <strong>Contacto:</strong>
                            ${o.contact_details.email ? `<p>Email: ${o.contact_details.email}</p>` : ''}
                            ${o.contact_details.telephone ? `<p>Tel: ${o.contact_details.telephone}</p>` : ''}
                        </div>
                    ` : ''}
                </div>
            `;
            
            ocultarSecciones();
            document.getElementById('detalle-oficial').classList.remove('oculto');
        });
}

// 4 categorias de crimenes
function cargarCategorias() {
    fetch(`${API}/crime-categories?date=2024-01`)
        .then(res => res.json())
        .then(categorias => {
            mostrarCategorias(categorias.slice(0, 8));
        });
}

function mostrarCategorias(categorias) {
    let html = '';
    categorias.forEach(c => {
        html += `
            <div class="tarjeta" onclick="verDetalleCategoria('${c.url}', '${c.name}')">
                <h3>${c.name}</h3>
                <p>Click para ver detalles</p>
            </div>
        `;
    });
    document.getElementById('lista-categorias').innerHTML = html;
}

function verDetalleCategoria(url, nombre) {
    document.getElementById('contenido-categoria').innerHTML = `
        <h3>${nombre}</h3>
        <div class="info-detalle">
            <div class="item-detalle">
                <strong>Categoría:</strong>
                <p>${nombre}</p>
            </div>
            <div class="item-detalle">
                <strong>URL:</strong>
                <p>${url}</p>
            </div>
            <div class="item-detalle">
                <strong>Descripción:</strong>
                <p>Esta es una categoría de crimen utilizada por la policía del Reino Unido para clasificar los incidentes reportados.</p>
            </div>
        </div>
    `;
    
    ocultarSecciones();
    document.getElementById('detalle-categoria').classList.remove('oculto');
}


function ocultarSecciones() {
    document.querySelectorAll('.seccion').forEach(s => s.classList.add('oculto'));
}

function cerrarDetalle(idDetalle) {
    document.getElementById(idDetalle).classList.add('oculto');
    document.querySelectorAll('.seccion').forEach(s => s.classList.remove('oculto'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
}