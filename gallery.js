
// GALLERY SCRIPT

// --- Gallery Lightbox ---
function openLightbox(img) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = img.alt;
    lightbox.classList.add('active');
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    
    // Kosongkan src bila tutup (elak gambar kosong nampak)
    setTimeout(() => {
        document.getElementById('lightbox-img').src = '';
    }, 300);
}

// Tutup lightbox bila click background (bukan gambar)
document.addEventListener('click', function(event) {
    const lightbox = document.getElementById('lightbox');
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// Tutup lightbox dengan tekan Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') closeLightbox();
});

// --- Album Toggle System ---
function showAlbum(albumId, btnElement) {
    const selectedAlbum = document.getElementById(albumId);
    
    // Check kalau album yang ditekan tu dah terbuka
    const isAlreadyOpen = !selectedAlbum.classList.contains('hidden');

    // 1. Sembunyikan semua album
    const allAlbums = document.querySelectorAll('.photo-section');
    allAlbums.forEach(album => album.classList.add('hidden'));

    // 2. Buang class 'active' dari semua butang
    const allButtons = document.querySelectorAll('.album-btn');
    allButtons.forEach(btn => btn.classList.remove('active'));

    // 3. Kalau album tu BELUM terbuka, buka dia
    if (!isAlreadyOpen) {
        selectedAlbum.classList.remove('hidden');
        if (btnElement) btnElement.classList.add('active');
        
        setTimeout(() => {
            selectedAlbum.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }
}