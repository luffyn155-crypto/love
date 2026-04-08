// Global variables
let loveTimer;
let currentQuiz = 0;
let gameActive = false;
let gameScore = 0;
let fallingHearts = [];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initTypewriter();
    initLoveCounter();
    initParticles();
    initHeartTrail();
    initMusicToggle();
    scrollAnimations();
});

// Music Toggle
function initMusicToggle() {
    const musicToggle = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');
    
    musicToggle.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play().catch(() => {});
            musicToggle.innerHTML = '<i class="fas fa-music"></i>';
        } else {
            bgMusic.pause();
            musicToggle.innerHTML = '<i class="fas fa-music-slash"></i>';
        }
    });
}

// Love Counter
function initLoveCounter() {
    const startDate = new Date('2024-09-01'); // Change to your start date
    loveTimer = setInterval(() => {
        const now = new Date();
        const diff = now - startDate;
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        
        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    }, 60000);
}

// Typewriter Effect
function initTypewriter() {
    const messages = document.querySelectorAll('.typewriter-container .message');
    let index = 0;
    
    function typeMessage() {
        messages.forEach(msg => msg.style.display = 'none');
        const currentMsg = messages[index];
        currentMsg.style.display = 'block';
        currentMsg.classList.add('active');
        
        setTimeout(() => {
            index = (index + 1) % messages.length;
            typeMessage();
        }, 4000);
    }
    typeMessage();
}

// Particles & Hearts
function initParticles() {
    const particles = document.querySelector('.particles');
    const hearts = document.querySelector('.hearts');
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
        particles.appendChild(particle);
        
        if (i % 5 === 0) {
            const heart = document.createElement('div');
            heart.innerHTML = '💖';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDelay = Math.random() * 10 + 's';
            heart.style.fontSize = (10 + Math.random() * 20) + 'px';
            hearts.appendChild(heart);
        }
    }
}

// Heart Trail Cursor
function initHeartTrail() {
    document.addEventListener('mousemove', (e) => {
        const heart = document.createElement('div');
        heart.innerHTML = '💕';
        heart.style.position = 'fixed';
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
        heart.style.pointerEvents = 'none';
        heart.style.fontSize = '12px';
        heart.style.zIndex = '9999';
        heart.style.opacity = '0.7';
        heart.style.transition = 'all 0.5s ease';
        heart.style.transform = 'translate(-50%, -50%)';
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.style.opacity = '0';
            heart.style.transform = 'translate(-50%, -50%)
