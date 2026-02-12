// Configuración
const usuario_Git = 'https://api.github.com/users/el-ricky';

// Iniciar cuando cargue la página
window.addEventListener("load", () => {
    cargarPerfil();
    cargarRepositorios();
    cargarSeguidores();
    cargarSeguidos();
});

// Cargar perfil de GitHub
function cargarPerfil() {
    fetch(usuario_Git)
        .then(res => res.json())
        .then(usuario => {
            mostrarPerfil(usuario);
        });
}

function mostrarPerfil(usuario) {
    document.getElementById('info-perfil').innerHTML = `
        <img src="${usuario.avatar_url}" alt="${usuario.name}" class="avatar-perfil">
        <div class="detalles-perfil">
            <h1>${usuario.name || usuario.login}</h1>
            <p>@${usuario.login}</p>
            <p>${usuario.bio || 'Sin biografía'}</p>
            <p>${usuario.location || 'Sin ubicación'}</p>
            <p>${usuario.public_repos} repositorios | ${usuario.followers} seguidores</p>
        </div>
    `;
}

// Cargar repositorios (6 más recientes)
function cargarRepositorios() {
    const url = `${usuario_Git}/repos?sort=updated&per_page=6&type=owner&direction=desc`;

    fetch(url)
        .then(res => res.json())
        .then(repositorios => {
            mostrarRepositorios(repositorios);
        });
}

function mostrarRepositorios(repositorios) {
    let html = '';

    repositorios.forEach(repo => {
        // Si tiene homepage, usarla, si no se construye la URL de GitHub Pages
        let enlaceWeb = repo.homepage 
            ? repo.homepage 
            : `https://el-ricky.github.io/${repo.name}/`;
        
        html += `
            <div class="tarjeta-proyecto">
                <h3>${repo.name}</h3>
                <p>${repo.description || 'Sin descripción'}</p>
                <div class="estadisticas-proyecto">
                     ${repo.stargazers_count} |  ${repo.forks_count}
                    ${repo.language ? ` |  ${repo.language}` : ''}
                </div>
                <div class="botones-proyecto">
                    <a href="${enlaceWeb}" target="_blank" class="boton-web">Ver Página Web</a>
                    <a href="${repo.html_url}" target="_blank" class="boton-codigo"> Ver Código</a>
                </div>
            </div>
        `;
    });

    document.getElementById('grilla-proyectos').innerHTML = html;
}

// Cargar seguidores (5 primeros)
function cargarSeguidores() {
    const url = `${usuario_Git}/followers?per_page=5`;

    fetch(url)
        .then(res => res.json())
        .then(seguidores => {
            mostrarSeguidores(seguidores);
        });
}

function mostrarSeguidores(seguidores) {
    let html = '';

    seguidores.forEach(seguidor => {
        html += `
            <div class="item-seguidor">
                <img src="${seguidor.avatar_url}" alt="${seguidor.login}" class="avatar-seguidor">
                <p class="nombre-seguidor">${seguidor.login}</p>
            </div>
        `;
    });

    document.getElementById('lista-seguidores').innerHTML = html;
} 

// Cargar seguidos (5 primeros)
function cargarSeguidos() {
    const url = `${usuario_Git}/following?per_page=5`;

    fetch(url)
        .then(res => res.json())
        .then(seguidos => {
            mostrarSeguidos(seguidos);
        });
}

function mostrarSeguidos(seguidos) {
    let html = '';

    seguidos.forEach(seguido => {
        html += `
            <div class="item-seguido">
                <img src="${seguido.avatar_url}" alt="${seguido.login}" class="avatar-seguido">
                <p class="nombre-seguido">${seguido.login}</p>
            </div>
        `;
    });

    document.getElementById('lista-seguidos').innerHTML = html;
}