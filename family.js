
// FAMILY SCRIPT 

// --- Family Lightbox System ---
function openFamilyLightbox(img) {
    const lightbox = document.getElementById('family-lightbox');
    const lightboxImg = document.getElementById('family-lightbox-img');
    const lightboxCaption = document.getElementById('family-lightbox-caption');
    
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = img.alt;
    lightbox.classList.add('active');
}

function closeFamilyLightbox() {
    const lightbox = document.getElementById('family-lightbox');
    lightbox.classList.remove('active');
}

// Tutup lightbox dengan tekan Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') closeFamilyLightbox();
});