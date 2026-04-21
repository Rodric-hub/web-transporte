import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDaUCZLWzTaF1hv0OLt-y-kWNyFJTYGeaE",
  authDomain: "seguimiento-9b941.firebaseapp.com",
  projectId: "seguimiento-9b941",
  storageBucket: "seguimiento-9b941.appspot.com",
  messagingSenderId: "134071533585",
  appId: "1:134071533585:web:a97f4692a949b94b4431b0",
  measurementId: "G-Q5BGBPH6J4",
  databaseURL: "https://seguimiento-9b941-default-rtdb.firebaseio.com"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Obtener el ID dinámico desde la URL (ej: ?id=pedido123)
const params = new URLSearchParams(window.location.search);
const id = params.get("id") || "camion1"; // Por defecto usa 'camion1' si no hay parámetro

// Inicializar el mapa
const map = L.map("map").setView([-12.0464, -77.0428], 13); // ubicación inicial
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; OpenStreetMap contributors',
}).addTo(map);

// Crear marcador
const marker = L.marker([-12.0464, -77.0428]).addTo(map);

// Escuchar cambios en Firebase para el ID dinámico
const camionRef = ref(database, id);
onValue(camionRef, (snapshot) => {
  const data = snapshot.val();
  if (data) {
    const { lat, lng } = data;
    marker.setLatLng([lat, lng]);
    map.setView([lat, lng]);
    console.log("Ubicación actualizada:", lat, lng);
  }
});
