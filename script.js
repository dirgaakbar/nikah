// Ambil Nama dari URL ?to=NamaTamu
const urlParams = new URLSearchParams(window.location.search);
const guestName = urlParams.get('to') || "Tamu Undangan";
document.getElementById('guestName').innerText = guestName;

// AOS Inisialisasi
AOS.init({ duration: 1500 });

// Loading Screen
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').style.display = 'none';
    }, 2000);
});

// Buka Undangan & Putar Musik
const audio = document.getElementById('weddingMusic');

function openInvitation() {
    // Sembunyikan Cover & Tampilkan Main
    document.getElementById('cover').style.display = 'none';
    document.getElementById('main-invitation').style.display = 'block';
    
    // Putar Musik
    audio.volume = 0.5;
    audio.play();
    
    // Refresh AOS agar terbaca di main content
    AOS.refresh();
}

function toggleMusic() {
    if (audio.paused) {
        audio.play();
        document.getElementById('muteBtn').innerText = "🎵";
    } else {
        audio.pause();
        document.getElementById('muteBtn').innerText = "🔇";
    }
}
