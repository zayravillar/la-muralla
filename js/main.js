//Validación de formularios de Bootstrap
(() => {
  'use strict'

 
  const forms = document.querySelectorAll('.needs-validation')

  
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})()

// Mapa de Leaflet
const masterDLocation = {
  lat: 36.7137223,
  lng: -4.4280043
};

const map = L.map('map').setView([masterDLocation.lat, masterDLocation.lng],13);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

let marker = L.marker([
  masterDLocation.lat,
  masterDLocation.lng
])
  .addTo(map)
  .bindPopup("MasterD")
  .openPopup();

if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    function (position) {
      const userLat = position.coords.latitude;
      const userLng = position.coords.longitude;

      map.setView([userLat, userLng], 14);
      marker
        .setLatLng([userLat, userLng])
        .setPopupContent("Tu ubicación")
        .openPopup();
  },
    function () {
          console.warn("Permisos de ubicación denegados");
    }
  );
}