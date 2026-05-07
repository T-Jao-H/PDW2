// Java Script starts here

// --- Dark/Light Mode Toggle ---
const themeBtn = document.getElementById('themeToggleBtn');
if (localStorage.getItem('theme') === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeBtn.innerText = '☀️ Light Mode';
}

function toggleTheme() {
    const root = document.documentElement;
    if (root.getAttribute('data-theme') === 'dark') {
        root.removeAttribute('data-theme');
        themeBtn.innerText = '🌙 Dark Mode';
        localStorage.setItem('theme', 'light');
    } else {
        root.setAttribute('data-theme', 'dark');
        themeBtn.innerText = '☀️ Light Mode';
        localStorage.setItem('theme', 'dark');
    }
}

// --- ENHANCED AUDIO VOLUME LOGIC ---
const audioMain = document.getElementById('mainMusic');
const audioLeft = document.getElementById('leftMusic');
const audioRight = document.getElementById('rightMusic');

const MAX_VOLUME = 0.45; // Set global volume here (0.0 to 1.0)
const FADE_SPEED = 0.02; // How fast the fade happens

// Set initial volumes to 0
[audioMain, audioLeft, audioRight].forEach(a => {
    a.volume = 0;
});

function fadeAudio(targetAudio, fadeIn = true) {
    if (fadeIn) {
        targetAudio.play();
        let fadeUp = setInterval(() => {
            if (targetAudio.volume < MAX_VOLUME) {
                targetAudio.volume = Math.min(MAX_VOLUME, targetAudio.volume + FADE_SPEED);
            } else {
                clearInterval(fadeUp);
            }
        }, 50);
    } else {
        let fadeDown = setInterval(() => {
            if (targetAudio.volume > 0) {
                targetAudio.volume = Math.max(0, targetAudio.volume - FADE_SPEED);
            } else {
                targetAudio.pause();
                clearInterval(fadeDown);
            }
        }, 50);
    }
}

function togglePanel(panelId) {
    const panel = document.getElementById(panelId);
    const wasExpanded = panel.classList.contains('expanded');

    // 1. Determine what is currently playing to fade it out
    if (document.querySelector('.side-barrier.expanded')) {
        const currentOpenId = document.querySelector('.side-barrier.expanded').id;
        fadeAudio(currentOpenId === 'leftBarrier' ? audioLeft : audioRight, false);
    } else {
        fadeAudio(audioMain, false);
    }

    // 2. Toggle Classes
    document.querySelectorAll('.side-barrier').forEach(p => p.classList.remove('expanded'));

    if (!wasExpanded) {
        panel.classList.add('expanded');
        // Fade in the appropriate side music
        fadeAudio(panelId === 'leftBarrier' ? audioLeft : audioRight, true);
    } else {
        // Return to main music
        fadeAudio(audioMain, true);
    }
}

document.body.addEventListener('click', () => {
    if (audioMain.paused && !document.querySelector('.side-barrier.expanded')) {
        fadeAudio(audioMain, true);
    }
}, { once: true });


// --- Digital Clock ---
function updateClock() {
    const now = new Date();
    document.getElementById('clockTime').innerText = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    document.getElementById('clockDate').innerText = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
}
updateClock();
setInterval(updateClock, 1000);

// --- Weather Fetch ---
async function fetchWeather() {
    try {
        const url = 'https://api.open-meteo.com/v1/forecast?latitude=45.52&longitude=-122.67&current_weather=true&temperature_unit=fahrenheit';
        const response = await fetch(url);
        const data = await response.json();
        if (data.current_weather) {
            document.getElementById('weatherTemp').innerText = `${Math.round(data.current_weather.temperature)}°F`;
            document.getElementById('weatherDesc').innerText = "Clear skies"; 
        }
    } catch (e) { document.getElementById('weatherDesc').innerText = 'Weather unavailable'; }
}
fetchWeather();