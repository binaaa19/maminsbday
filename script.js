let posisiSlider = 0;
const slider = document.getElementById('slider');
const totalGambar = slider.children.length;

function geserKanan() {
  if (posisiSlider < totalGambar - 1) {
    posisiSlider++;
    updateSlider();
  }
}

function geserKiri() {
  if (posisiSlider > 0) {
    posisiSlider--;
    updateSlider();
  }
}

function updateSlider() {
  slider.style.transform = `translateX(-${posisiSlider * 100}%)`;
}

function buatBalon() {
  const container = document.getElementById('balloon-container');
  const balon = document.createElement('div');
  balon.classList.add('balloon');
  balon.style.left = Math.random() * 100 + 'vw';
  balon.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 70%)`;

  container.appendChild(balon);

  setTimeout(() => {
    balon.remove();
  }, 5200); // Hapus balon setelah selesai animasi
}

// ⏱️ Jalankan setiap 500ms
const intervalId = setInterval(buatBalon, 500);

// ❌ Stop setelah 5 detik
setTimeout(() => {
  clearInterval(intervalId);
}, 5000);
