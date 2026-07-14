/* ============================================
   LOVE LETTER
============================================ */
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBuNBePvIxhUBW0gn0jQsDEa0v9XCw9aCA",
    authDomain: "cobaweb-a2106.firebaseapp.com",
    projectId: "cobaweb-a2106",
    storageBucket: "cobaweb-a2106.firebasestorage.app",
    messagingSenderId: "483803099434",
    appId: "1:483803099434:web:24d5746a08b74f94acae53",
    measurementId: "G-YV453ZQTJV"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);


const openBtn = document.getElementById("openBtn");
const hero = document.getElementById("hero");
const letterSection = document.getElementById("letterSection");

const envelope = document.getElementById("envelope");
const front = document.getElementById("front");

const card = document.getElementById("card");

const message = document.getElementById("message");
const cursor = document.getElementById("cursor");

const popup = document.getElementById("popup");

const closePopup = document.getElementById("closePopup");
const forgiveBtn = document.getElementById("forgiveBtn");

const loading = document.getElementById("loading");

const overlay = document.getElementById("overlay");

const bgm = document.getElementById("bgm");

const musicIndicator = document.getElementById("musicIndicator");

const scrollBtn = document.getElementById("scrollTop");

/* ============================================
   LOADING
============================================ */
async function logVisit() {

    try {

        await addDoc(collection(db, "visits"), {

            openedAt: serverTimestamp()

        });

        console.log("Link dibuka");

    } catch (err) {

        console.error(err);

    }

}

window.addEventListener("load", () => {

    logVisit();

    setTimeout(() => {

        loading.style.display = "none";

    }, 1800);

});

/* ============================================
   MUSIC
============================================ */

function playMusic() {

    bgm.volume = 0.45;

    bgm.loop = true;

    bgm.play().catch(() => {

        console.log("Autoplay diblokir browser");

    });

}

window.addEventListener("load", () => {

    playMusic();

});

document.addEventListener("click", playMusic, {

    once: true

});

/* ============================================
   OPEN LETTER
============================================ */

openBtn.onclick = () => {

    playMusic();

    hero.style.display = "none";

    letterSection.classList.remove("hidden");

    setTimeout(() => {

        envelope.classList.add("open");

        front.classList.add("open");

    }, 400);

    setTimeout(() => {

        card.style.display = "block";

        card.classList.add("fadeIn");

        card.scrollIntoView({

            behavior: "smooth"

        });

        typeWriter();

    }, 1300);

};

/* ============================================
   TYPEWRITER
============================================ */

let index = 0;

let typing = false;

function typeWriter() {

    if (typing) return;

    typing = true;

    message.innerHTML = "";

    cursor.style.display = "inline";

    function write() {

        if (index < letterText.length) {

            message.innerHTML += letterText.charAt(index);

            index++;

            message.scrollTop = message.scrollHeight;

            setTimeout(write, 30);

        }

        else {

            cursor.style.display = "none";

            typing = false;

        }

    }

    write();

}

/* ============================================
   AUTO SCROLL
============================================ */

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        scrollBtn.style.display = "block";

    }

    else {

        scrollBtn.style.display = "none";

    }

});

scrollBtn.onclick = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};

/* ============================================
   PREVENT DOUBLE CLICK
============================================ */

openBtn.addEventListener("click", () => {

    openBtn.disabled = true;

});

/* ============================================
   PREVENT DRAG
============================================ */

document.addEventListener("dragstart", e => {

    e.preventDefault();

});

document.addEventListener("contextmenu", e => {

    e.preventDefault();

});
/* ============================================
   FORGIVE BUTTON
============================================ */

forgiveBtn.addEventListener("click", () => {

    // tampilkan overlay
    overlay.style.display = "block";

    // tampilkan popup
    popup.classList.add("show");

    // efek confetti sederhana
    for (let i = 0; i < 80; i++) {

        const confetti = document.createElement("div");

        confetti.innerHTML = ["❤️","💖","💕","💛","✨","🧸","🐥"][Math.floor(Math.random()*7)];

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-30px";
        confetti.style.fontSize = (18 + Math.random()*18) + "px";
        confetti.style.zIndex = "9999";
        confetti.style.pointerEvents = "none";
        confetti.style.transition = "transform 4s linear, opacity 4s linear";

        document.body.appendChild(confetti);

        requestAnimationFrame(() => {

            confetti.style.transform =
                `translateY(${window.innerHeight + 100}px)
                 rotate(${Math.random()*720}deg)`;

            confetti.style.opacity = "0";

        });

        setTimeout(() => {

            confetti.remove();

        }, 4000);

    }

});

/* ============================================
   CLOSE POPUP
============================================ */

closePopup.addEventListener("click", () => {

    popup.classList.remove("show");

    overlay.style.display = "none";

});

/* ============================================
   CLOSE POPUP WHEN CLICK OUTSIDE
============================================ */

popup.addEventListener("click", (e) => {

    if (e.target === popup) {

        popup.classList.remove("show");

        overlay.style.display = "none";

    }

});
