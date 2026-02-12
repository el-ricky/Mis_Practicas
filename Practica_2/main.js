//variables para la posicion base del mapa
let latitud
let longitud

//verificamos si el navegador soporta geolocalizacion
if (navigator.geolocation) {

    navigator.geolocation.getCurrentPosition(
        (coordenadas) => {
            //coordenadas de mi casa
            latitud = 21.140769;
            longitud = -98.583250;
            //esquinas de mi casa
            const A = [21.14083, -98.58329];
            const B = [21.140714, -98.583296];
            const C = [21.140707, -98.583210];
            const D = [21.140819, -98.583194];

            //coordenada donde se iniciara el mapa
            const coordenada = [latitud, longitud];
            let map = L.map('map').setView(coordenada, 16);

            L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            }).addTo(map);

            //creamos el poligono usando las esquinas de mi casa (A,B,C,D)
            let polygon = L.polygon (
                    [A, B, C, D],
                    { color: 'blue' }
                ).addTo(map);
                
                //marcador que se pondrá dentro del poligono
                let marcadorPoligono;
                //funcion cuando se dé click en el poligono
                polygon.on('click', function (e) {

                // para evitar que nuestro poligono se llene de marcadores
                //romovemos el que esté para crear uno nuevo
                if (marcadorPoligono) {
                    map.removeLayer(marcadorPoligono);
                }
                // Creamos marcador justo donde se dio click
                marcadorPoligono = L.marker(e.latlng).addTo(map);

                marcadorPoligono.bindPopup(
                    "<b>MAZAQUILICO</b> <br> <b>Mi casa </b><br>" +
                    "Latitud: " + e.latlng.lat.toFixed(6) + "<br>" +
                    "Longitud: " + e.latlng.lng.toFixed(6)).openPopup();
            });
            // Ajusta el zoom y la vista para que el polígono quede completamente visible
            map.fitBounds(polygon.getBounds());
        },
        // Si falla al obtener coordenadas entra aquí
        (error) => {
            alert("Error obteniendo coordenadas");
        });
}
else {
    // Si el navegador NO soporta geolocalización entra aquí
    alert("Geolocalización no soportada en este navegador");
}