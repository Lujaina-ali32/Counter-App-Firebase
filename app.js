import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getDatabase , ref ,set , onValue } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";

    const firebaseConfig = {
      apiKey: "AIzaSyAQsdKOlG6fcFAw1UxXA4qBSL3_OrjUCEI",
      authDomain: "real-time-database-4c3c2.firebaseapp.com",
      databaseURL: "https://real-time-database-4c3c2-default-rtdb.firebaseio.com",
      projectId: "real-time-database-4c3c2",
      storageBucket: "real-time-database-4c3c2.firebasestorage.app",
      messagingSenderId: "811874664813",
      appId: "1:811874664813:web:267194f197eae94a845a64"
    };

    const app = initializeApp(firebaseConfig);
    const db = getDatabase(app);
    const counterRef = ref(db, 'counterApp');

    function updateCounter(value) {
      set(counterRef, value);
    }

    const counterEl = document.getElementById("counter");

    document.getElementById('increment').addEventListener("click", () => {
      let count = Number(counterEl.innerText);
      updateCounter(count + 1);
      counterEl.style.animation = "flip 1s ease-in-out";
      setTimeout(() => counterEl.style.animation = "", 1000);
    });

    document.getElementById('decrement').addEventListener("click", () => {
      let count = Number(counterEl.innerText);
      updateCounter(count - 1);
      counterEl.style.animation = "flip 1s ease-in-out";
      setTimeout(() => counterEl.style.animation = "", 1000);
    });

    onValue(counterRef, function(snapshot) {
      counterEl.innerText = snapshot.val();
    });


    for (let i = 0; i < 40; i++) {
      const p = document.createElement('div');
      p.classList.add('particle');
      p.style.left = Math.random() * 100 + 'vw';
      p.style.animationDuration = (5 + Math.random() * 10) + 's';
      p.style.background = Math.random() > 0.5 ? '#00ffff' : '#ff00ff';
      document.body.appendChild(p);
    }