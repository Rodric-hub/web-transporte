// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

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

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database };
