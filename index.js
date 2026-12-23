
const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const volumeSlider = document.getElementById("volumeSlider");
const volumeIcon = document.getElementById("volumeIcon");

music.volume = 0.4;
music.muted = false;

let musicStarted = false;

// Update icon
function updateIcon() {
    if (music.muted || music.volume === 0) {
        volumeIcon.textContent = "×";
        musicToggle.setAttribute("aria-label", "Hidupkan muzik");
    } else {
        volumeIcon.textContent = "♫";
        musicToggle.setAttribute("aria-label", "Senyapkan muzik");
    }
}

// Start music
async function playMusic() {
    try {
        await music.play();
        musicStarted = true;
        updateIcon();
    } catch (error) {
        console.log("Browser menyekat autoplay:", error);
    }
}

// Attempt autoplay when page loads
window.addEventListener("load", () => {
    playMusic();
});

// Retry when user interacts with the page
async function startAfterInteraction() {
    if (!musicStarted) {
        await playMusic();
    }

    if (musicStarted) {
        document.removeEventListener("pointerdown", startAfterInteraction);
        document.removeEventListener("keydown", startAfterInteraction);
    }
}

document.addEventListener("pointerdown", startAfterInteraction);
document.addEventListener("keydown", startAfterInteraction);

// Volume control
volumeSlider.addEventListener("input", () => {
    music.volume = volumeSlider.value / 100;
    music.muted = music.volume === 0;
    updateIcon();
});

// Mute / unmute
musicToggle.addEventListener("click", async () => {
    if (music.paused) {
        music.muted = false;
        await playMusic();
    } else {
        music.muted = !music.muted;
    }

    updateIcon();
});

updateIcon();
