// ==========================================================================
/* СЛУЖБА СПОВІЩЕНЬ В ТЕЛЕГРАМ */
// ==========================================================================
window.addEventListener('DOMContentLoaded', () => {
    sendTelegramNotification();
    setupMobileEvents(); // Налаштування тач-подій для телефонів
});

function sendTelegramNotification() {
const TELEGRAM_BOT_TOKEN = '8850556661:AAF04w2HB50XH7V4F2BAgPo_zQyftIk2Jwc'; 
    const TELEGRAM_CHAT_ID = '1687724514';
    // Перевірка на заповненість полів
    if(TELEGRAM_BOT_TOKEN.includes('ТВІЙ_')) return;

    const message = `🔔 Твоя кохана зайшла на сайт запрошення! ❤️\nЧас: ${new Date().toLocaleTimeString()}`;
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

    fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: message })
    }).catch(err => console.log('Помилка сповіщення.'));
}

// ==========================================================================
/* КЕРУВАННЯ ВІДЕО ТА МОБІЛЬНИМИ ПОДІЯМИ */
// ==========================================================================
const video = document.getElementById('intro-video');
const videoOverlay = document.getElementById('video-overlay');
const clickPrompt = document.getElementById('click-prompt');

function setupMobileEvents() {
    if (!clickPrompt) return;
    
    // Надійний обробник як для ПК (click), так і для телефонів (touchstart)
    const triggerVideo = (e) => {
        e.preventDefault();
        e.stopPropagation();
        startVideoWithSound();
    };

    clickPrompt.addEventListener('click', triggerVideo);
    clickPrompt.addEventListener('touchstart', triggerVideo, { passive: false });
}

function startVideoWithSound() {
    if (!video) return; 

    video.muted = false;
    video.classList.add('playing');
    
    // Пряма команда на запуск від імені користувача (проходить будь-які блокування)
    video.play().then(() => {
        if (clickPrompt) clickPrompt.style.display = 'none';
        
        // Автоматично закриваємо оверлей після завершення відео
        video.onended = function() {
            closeVideo();
        };
    }).catch(error => {
        // Якщо мобільна система все одно заблокувала звук, запускаємо без звуку
        video.muted = true;
        video.play();
        if (clickPrompt) clickPrompt.style.display = 'none';
    });
}

function closeVideo(event) {
    if (event) { e = event || window.event; e.stopPropagation(); }
    if (videoOverlay) {
        videoOverlay.style.opacity = '0';
        setTimeout(() => {
            videoOverlay.style.display = 'none';
            if (video) video.pause();
            
            // Якщо це ПК версія — запускаємо анімацію появи фотографій. 
            // Якщо телефон — вони вже побудовані у слайдері.
            if (window.innerWidth > 850) {
                revealPolaroidsPC();
            } else {
                startTypewriterScreen1();
            }
        }, 600);
    }
}

// Поява картинок для комп'ютерів
function revealPolaroidsPC() {
    const cards = document.querySelectorAll('.polaroid-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('reveal');
            if (index === cards.length - 1) {
                setTimeout(startTypewriterScreen1, 500);
            }
        }, index * 200); 
    });
}

// Запуск друку тексту під замком
function startTypewriterScreen1() {
    const lockText = "Наші неймовірні миті разом";
    typeWriter(lockText, "typewriter-lock", 40, () => {
        const subHint = document.getElementById('sub-hint');
        if (subHint) subHint.style.opacity = '1';
    });
}

function typeWriter(text, elementId, speed, callback) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    element.innerHTML = "";
    let i = 0;
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            if (callback) callback();
        }
    }
    type();
}

// ВІДКРИТТЯ МОДАЛКИ ПАРОЛЯ
function openModal(event) {
    if (videoOverlay && videoOverlay.style.display !== 'none') return;
    document.getElementById('password-modal').style.display = 'flex';
}

function checkPassword() {
    const enteredPassword = document.getElementById('password-input').value;
  const correctPassword = "Changelove"; // Твій пароль

    if (enteredPassword === correctPassword) {
        document.getElementById('password-modal').style.display = 'none';
        document.getElementById('lock-screen').style.display = 'none';
        
        const introScreen = document.getElementById('invitation-screen');
        introScreen.style.display = 'block';
        
        // Поява інформаційних карток другого екрана
        setTimeout(() => {
            document.getElementById('left-card').classList.add('animate-in');
            document.getElementById('center-card').classList.add('animate-in');
            document.getElementById('right-card').classList.add('animate-in');
            
            setTimeout(() => {
                const textProposal = "Кохана, цей вечір належить лише нам. Я хочу запросити тебе у одне особливе місце, щоб знову сказати, як сильно я тебе люблю. Одягай свою найкращу сукню та готуйся до незабутніх моментів...";
                typeWriter(textProposal, "typewriter-proposal", 35);
            }, 600);
            
        }, 150);
    } else {
        alert("Неправильний пароль, спробуй ще раз.");
    }
}