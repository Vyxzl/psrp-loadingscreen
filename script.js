// 🕹️ Pulse RP Loading Screen Script ⚡

// Get the loading bar element
const loadingBar = document.getElementById('loading-bar');

let width = 0;

// Smoothly increase loading bar width to 100%
const loadingInterval = setInterval(() => {
    if (width >= 100) {
        clearInterval(loadingInterval);
    } else {
        width += 1; // Increase by 1% every 100ms
        loadingBar.style.width = width + '%';
    }
}, 100);
