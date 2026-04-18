const slider = document.getElementById('slider');
const slides = document.querySelectorAll('.slide');
let currentIndex = 0;

function setPositionByIndex() {
    const width = slider.parentElement.offsetWidth;
    slider.style.transition = 'transform 0.4s ease-out';
    slider.style.transform = `translateX(${-currentIndex * width}px)`;
}

function moveSlide(direction) {
    currentIndex += direction;
    if (currentIndex >= slides.length) currentIndex = 0;
    if (currentIndex < 0) currentIndex = slides.length - 1;
    setPositionByIndex();
}

// Auto Slide setiap 5 detik
setInterval(() => {
    moveSlide(1);
}, 5000);

// Chat Toggle
function toggleChat() {
    const chatBox = document.getElementById('chat-box');
    chatBox.style.display = (chatBox.style.display === 'block') ? 'none' : 'block';
}

// Efek Love Jatuh (Optimasi agar tidak lag)
function createCoin() {
    const coinsContainer = document.querySelector(".coins");
    if(!coinsContainer) return;

    const coin = document.createElement("div");
    coin.classList.add("coin");
    coin.innerHTML = "❤️";
    coin.style.left = Math.random() * 100 + "vw";
    coin.style.animationDuration = (Math.random() * 2 + 3) + "s";
    
    coinsContainer.appendChild(coin);
    setTimeout(() => { coin.remove(); }, 5000);
}
setInterval(createCoin, 800);

// Handle resize layar
window.addEventListener('resize', setPositionByIndex);

// Support Swipe di HP
let startX = 0;
slider.addEventListener('touchstart', e => startX = e.touches[0].clientX);
slider.addEventListener('touchend', e => {
    let endX = e.changedTouches[0].clientX;
    if (startX - endX > 50) moveSlide(1);
    if (startX - endX < -50) moveSlide(-1);
});