// ============================================
// GLOBAL SCRIPT - GUNA UNTUK SEMUA PAGE
// ============================================

// --- Notification on load ---
window.onload = function() {
    console.log("Welcome to my IMD318 Personal Website!");
};

// --- Live Clock in Footer ---
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    const dateString = now.toLocaleDateString();
    document.getElementById('live-clock').innerHTML = dateString + " | " + timeString;
}
setInterval(updateClock, 1000);
updateClock();

// --- Hide/Show Global Stickers ---
window.addEventListener('DOMContentLoaded', function() {
    const coverPage = document.getElementById('coverPage');
    const globalStickers = document.querySelector('.global-sticker-container');
    
    if (coverPage && !coverPage.classList.contains('hidden')) {
        if (globalStickers) globalStickers.style.display = 'none';
    } else {
        if (globalStickers) globalStickers.style.display = 'block';
    }
});

// --- Enter Website (Cover Page) ---
function enterWebsite() {
    const cover = document.getElementById('coverPage');
    cover.classList.add('hidden');
    
    setTimeout(function() {
        const globalStickers = document.querySelector('.global-sticker-container');
        if (globalStickers) globalStickers.style.display = 'block';
    }, 1000);
}