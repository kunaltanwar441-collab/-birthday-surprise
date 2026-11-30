// ==================================
// GET WEBSITE ELEMENTS
// ==================================

const surpriseBtn = document.getElementById("surpriseBtn");

const welcomeScreen = document.getElementById("welcomeScreen");

const mainWebsite = document.getElementById("mainWebsite");

const backgroundMusic = document.getElementById("backgroundMusic");

const birthdaySong = document.getElementById("birthdaySong");

const memoryVideo = document.getElementById("memoryVideo");

// ==================================
// OPEN BIRTHDAY SURPRISE
// ==================================

surpriseBtn.addEventListener("click", function () {

    welcomeScreen.style.display = "none";
    mainWebsite.classList.remove("hidden");

    // START BACKGROUND MUSIC

backgroundMusic.volume = 0.7;

backgroundMusic.currentTime = 0;

backgroundMusic.play()
    .then(() => {
        console.log("Background music started successfully! ❤️");
    })
    .catch(error => {
        console.error("Music playback failed:", error);
    });

    // Birthday flower animation
    gsap.from(".birthday-flower", {
        scale: 0,
        rotation: 360,
        duration: 1.5,
        ease: "back.out(1.7)"
    });

    // Birthday text animation
    gsap.from(
        ".birthday-section h1, .birthday-section h2",
        {
            y: 80,
            opacity: 0,
            duration: 1.5,
            stagger: 0.3,
            ease: "power3.out"
        }
    );

    gsap.from(".birthday-section p", {
        opacity: 0,
        y: 30,
        duration: 1.5,
        delay: 0.8
    });

});

// ==================================
// BIRTHDAY COUNTDOWN - 1 DECEMBER 2026
// ==================================

// Birthday date: 1 December 2026, 12:00 AM IST

const birthdayDate = new Date(
    "2026-12-01T00:00:00+05:30"
).getTime();

let celebrationStarted = false;


// ==================================
// UPDATE COUNTDOWN
// ==================================

function updateCountdown() {

    const now = Date.now();

    const difference = birthdayDate - now;


    // Check if birthday has arrived

    if (difference <= 0) {

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        startBirthdayCelebration();

        return;
    }


    // Calculate remaining time

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );


    // Display countdown

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

}


// ==================================
// START COUNTDOWN
// ==================================

updateCountdown();

setInterval(updateCountdown, 1000);

// ==================================
// BIRTHDAY CELEBRATION
// ==================================

function startBirthdayCelebration() {

    if (celebrationStarted) return;

    celebrationStarted = true;

    // Show birthday message
    document.getElementById("birthdayMessage")
        .classList.remove("hidden");

    // Show song button
    document.getElementById("playBirthdaySong")
        .classList.remove("hidden");

    // Stop normal background music
    backgroundMusic.pause();

    // Start sunflower rain
    createSunflowerRain();

    // Try to play birthday song
    birthdaySong.volume = 0.8;

    birthdaySong.play().catch(error => {

        console.log("Click the song button to play music.");

    });

}


// ==================================
// PLAY BIRTHDAY SONG BUTTON
// ==================================

document.getElementById("playBirthdaySong")
    .addEventListener("click", function () {

        birthdaySong.play().catch(error => {
            console.log("Song playback error:", error);
        });

        this.textContent = "🎵 Birthday Music Playing ❤️";

    });


// ==================================
// SUNFLOWER RAIN ANIMATION
// ==================================

function createSunflowerRain() {

    const flowers = ["🌻", "🌼", "🌻", "✨", "💛"];

    const rainInterval = setInterval(() => {

        const flower = document.createElement("div");

        flower.classList.add("birthday-petal");

        flower.textContent =
            flowers[Math.floor(Math.random() * flowers.length)];

        flower.style.left = Math.random() * 100 + "vw";

        flower.style.fontSize =
            Math.random() * 25 + 20 + "px";

        flower.style.animationDuration =
            Math.random() * 4 + 4 + "s";

        document.body.appendChild(flower);

        setTimeout(() => {
            flower.remove();
        }, 8500);

    }, 150);

    // Stop creating new flowers after 20 seconds
    setTimeout(() => {
        clearInterval(rainInterval);
    }, 20000);

}


// ==================================
// SUNFLOWER GARDEN ANIMATION
// ==================================

const garden = document.querySelector("#garden");

const gardenObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                gsap.to(".garden-flower", {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 1.5,
                    stagger: 0.3,
                    ease: "elastic.out(1, 0.6)"
                });

                gardenObserver.disconnect();

            }

        });

    }

);

gardenObserver.observe(garden);


// ==================================
// PHOTO GALLERY SCROLL ANIMATION
// ==================================

const galleryCards = document.querySelectorAll(".gallery-card");

const galleryObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                galleryObserver.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.2
    }

);

galleryCards.forEach(card => {

    galleryObserver.observe(card);

});


// ==================================
// CLICKABLE PHOTO GALLERY
// ==================================

// ==================================
// CUTE ANIMATED PHOTO GALLERY
// ==================================

const galleryImages = document.querySelectorAll(".polaroid img");

const imageModal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const modalCaption = document.getElementById("modalCaption");

const closeModal = document.getElementById("closeModal");
const nextImage = document.getElementById("nextImage");
const previousImage = document.getElementById("previousImage");

let currentImageIndex = 0;


// SHOW SELECTED IMAGE

function showImage(index) {

    currentImageIndex =
        (index + galleryImages.length) % galleryImages.length;

    const selectedImage = galleryImages[currentImageIndex];

    modalImage.src = selectedImage.src;

    modalCaption.textContent =
        selectedImage.parentElement.querySelector("p")?.textContent
        || "A beautiful memory 💗";

    // Restart zoom animation
    modalImage.style.animation = "none";

    void modalImage.offsetWidth;

    modalImage.style.animation = "imageZoom 0.5s ease";
}


// OPEN IMAGE

galleryImages.forEach((image, index) => {

    image.style.cursor = "pointer";

    image.addEventListener("click", () => {

        showImage(index);

        imageModal.classList.add("active");

        imageModal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

    });

});


// CLOSE IMAGE

function closeImageModal() {

    imageModal.classList.remove("active");

    imageModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}

closeModal.addEventListener("click", closeImageModal);


// NEXT IMAGE

nextImage.addEventListener("click", () => {

    showImage(currentImageIndex + 1);

});


// PREVIOUS IMAGE

previousImage.addEventListener("click", () => {

    showImage(currentImageIndex - 1);

});


// CLOSE ON BACKGROUND CLICK

imageModal.addEventListener("click", (event) => {

    if (event.target === imageModal) {

        closeImageModal();

    }

});


// KEYBOARD CONTROLS

document.addEventListener("keydown", (event) => {

    if (!imageModal.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeImageModal();
    }

    if (event.key === "ArrowRight") {
        showImage(currentImageIndex + 1);
    }

    if (event.key === "ArrowLeft") {
        showImage(currentImageIndex - 1);
    }

});

// =====================================
// CONTINUOUS FLOWERS & HEARTS RAIN 🌸
// =====================================

const fallingEmojis = [
    "🌸",
    "🌺",
    "🌻",
    "🌷",
    "💗",
    "💕",
    "💖",
    "❤️",
    "✨",
    "🦋",
    "🌼",
    "💐"
];

function createFallingEmoji() {

    const emoji = document.createElement("div");

    emoji.classList.add("falling-emoji");

    const randomEmoji =
        fallingEmojis[
            Math.floor(Math.random() * fallingEmojis.length)
        ];

    emoji.innerHTML = randomEmoji;

    // Random horizontal position
    emoji.style.left = Math.random() * 100 + "vw";

    // Random size
    emoji.style.fontSize =
        Math.random() * 20 + 15 + "px";

    // Random falling speed
    const duration = Math.random() * 5 + 5;

    emoji.style.animationDuration = duration + "s";

    // Random horizontal movement
    emoji.style.marginLeft =
        (Math.random() * 100 - 50) + "px";

    document.body.appendChild(emoji);

    // Remove emoji after animation
    setTimeout(() => {
        emoji.remove();
    }, duration * 1000);

}

// Create continuous rain
setInterval(createFallingEmoji, 350);

// ======================================
// BACKGROUND MUSIC & VIDEO CONTROL ❤️
// ======================================

// When bike video starts, pause background music
memoryVideo.addEventListener("play", function () {

    backgroundMusic.pause();

    console.log("Background music paused.");

});


// When bike video is paused, resume background music
memoryVideo.addEventListener("pause", function () {

    if (
        !memoryVideo.ended &&
        !celebrationStarted &&
        birthdaySong.paused
    ) {

        backgroundMusic.play().catch(error => {
            console.log("Background music error:", error);
        });

    }

});


// When bike video finishes, resume background music
memoryVideo.addEventListener("ended", function () {

    if (!celebrationStarted && birthdaySong.paused) {

        backgroundMusic.play().catch(error => {
            console.log("Background music error:", error);
        });

    }

});