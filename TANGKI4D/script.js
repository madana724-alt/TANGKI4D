const slider = document.getElementById('slider');
const slides = document.querySelectorAll('.slide');
let currentIndex = 0;
let isDragging = false;
let startPos = 0;
let currentTranslate = 0;
let prevTranslate = 0;
let animationID = 0;

// Update posisi slider berdasarkan index
function setPositionByIndex() {
    const sliderWidth = slider.parentElement.offsetWidth;
    currentTranslate = currentIndex * -sliderWidth;
    prevTranslate = currentTranslate;
    slider.style.transition = 'transform 0.4s ease-out';
    slider.style.transform = `translateX(${currentTranslate}px)`;
}

// Tombol Next/Prev
function moveSlide(direction) {
    currentIndex += direction;
    if (currentIndex >= slides.length) currentIndex = 0;
    if (currentIndex < 0) currentIndex = slides.length - 1;
    setPositionByIndex();
}

// Chat Toggle
function toggleChat() {
    const chatBox = document.getElementById('chat-box');
    chatBox.style.display = (chatBox.style.display === 'block') ? 'none' : 'block';
}

// Efek Love Jatuh
function createCoin() {
    const coin = document.createElement("div");
    coin.classList.add("coin");
    coin.innerHTML = "❤️";
    coin.style.left = Math.random() * 100 + "vw";
    coin.style.animationDuration = (Math.random() * 3 + 2) + "s";
    const coinsContainer = document.querySelector(".coins");
    if(coinsContainer) {
        coinsContainer.appendChild(coin);
        setTimeout(() => { coin.remove(); }, 5000);
    }
}
setInterval(createCoin, 500);

// Touch & Mouse Dragging Logic
slides.forEach((slide, index) => {
    const slideImage = slide.querySelector('img');
    slideImage.addEventListener('dragstart', (e) => e.preventDefault());

    // Touch
    slide.addEventListener('touchstart', (e) => {
        currentIndex = index;
        startPos = e.touches[0].clientX;
        isDragging = true;
        slider.style.transition = 'none';
    });

    slide.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        const currentPos = e.touches[0].clientX;
        currentTranslate = prevTranslate + currentPos - startPos;
        slider.style.transform = `translateX(${currentTranslate}px)`;
    });

    slide.addEventListener('touchend', () => {
        isDragging = false;
        const movedBy = currentTranslate - prevTranslate;
        if (movedBy < -100 && currentIndex < slides.length - 1) currentIndex += 1;
        if (movedBy > 100 && currentIndex > 0) currentIndex -= 1;
        setPositionByIndex();
    });
});

// Auto slide setiap 5 detik
setInterval(() => {
    if (!isDragging) moveSlide(1);
}, 5000);

window.onresize = setPositionByIndex;