// Data de início do relacionamento
const startDate = new Date('2025-01-08T00:00:00');

// Elementos DOM
const introScreen = document.getElementById('intro-screen');
const mainScreen = document.getElementById('main-screen');
const enterBtn = document.getElementById('enter-btn');
const loveBtn = document.getElementById('love-btn');
const heartsContainer = document.getElementById('hearts-container');

// Elementos do contador
const daysElement = document.getElementById('days');
const hoursElement = document.getElementById('hours');
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');
const orbitsElement = document.getElementById('orbits');

// Botão para entrar na história
enterBtn.addEventListener('click', () => {
    introScreen.classList.remove('active');
    mainScreen.classList.add('active');
    startCounter();
});

// Função para atualizar o contador
function updateCounter() {
    const now = new Date();
    const difference = now - startDate;
    
    // Calcular tempo
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);
    
    // Calcular voltas ao redor do sol (aproximadamente)
    const orbits = (days / 365.25).toFixed(6);
    
    // Atualizar elementos
    daysElement.textContent = days;
    hoursElement.textContent = hours;
    minutesElement.textContent = minutes;
    secondsElement.textContent = seconds;
    orbitsElement.textContent = orbits;
}

// Iniciar contador
function startCounter() {
    updateCounter();
    setInterval(updateCounter, 1000);
}

// Função para criar corações flutuantes
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '❤️';
    
    // Posição aleatória na tela
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.bottom = '0px';
    
    heartsContainer.appendChild(heart);
    
    // Remover coração após animação
    setTimeout(() => {
        heart.remove();
    }, 3000);
}

// Botão "Te Amo" - criar múltiplos corações
loveBtn.addEventListener('click', () => {
    // Criar vários corações
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            createHeart();
        }, i * 100);
    }
    
    // Efeito no botão
    loveBtn.style.transform = 'scale(1.1)';
    setTimeout(() => {
        loveBtn.style.transform = 'scale(1)';
    }, 200);
});

// Efeitos de partículas no fundo (opcional)
function createStars() {
    const starsContainer = document.createElement('div');
    starsContainer.style.position = 'fixed';
    starsContainer.style.top = '0';
    starsContainer.style.left = '0';
    starsContainer.style.width = '100%';
    starsContainer.style.height = '100%';
    starsContainer.style.pointerEvents = 'none';
    starsContainer.style.zIndex = '-1';
    
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.style.position = 'absolute';
        star.style.width = '2px';
        star.style.height = '2px';
        star.style.backgroundColor = 'white';
        star.style.borderRadius = '50%';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.opacity = Math.random();
        star.style.animation = `twinkle ${2 + Math.random() * 3}s infinite`;
        
        starsContainer.appendChild(star);
    }
    
    document.body.appendChild(starsContainer);
}

// CSS para animação das estrelas
const style = document.createElement('style');
style.textContent = `
    @keyframes twinkle {
        0%, 100% { opacity: 0.3; }
        50% { opacity: 1; }
    }
`;
document.head.appendChild(style);

// Inicializar estrelas
createStars();

// Animação suave de entrada
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 1s ease-in';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});