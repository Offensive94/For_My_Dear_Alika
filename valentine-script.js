// Загрузка
document.addEventListener('DOMContentLoaded', function() {
    
    // Элементы
    const lockScreen = document.getElementById('lockScreen');
    const unlockButton = document.getElementById('unlockButton');
    const mainContent = document.getElementById('mainContent');
    const bgMusic = document.getElementById('bgMusic');
    const magicButton = document.getElementById('magicButton');
    const secretMessage = document.getElementById('secretMessage');
    const heartsExplosion = document.getElementById('heartsExplosion');
    
    // Разблокировка
    unlockButton.addEventListener('click', function() {
        // Музыка
        bgMusic.play().catch(function(error) {
            console.log('Автозапуск музыки заблокирован браузером:', error);
        });
        
        // Скрываем экран
        lockScreen.classList.add('hidden');
        
        // Показываем контент
        setTimeout(function() {
            mainContent.classList.add('visible');
        }, 300);
    });
    
    // Сердечки
    const heartEmojis = ['💗', '💖', '💕', '💓', '💝', '💘', '❤️', '💞'];
    
    let buttonClicked = false;
    
    // Кнопка
    magicButton.addEventListener('click', function() {
        
        if (!buttonClicked) {
            buttonClicked = true;
            
            // Взрыв
            createHeartsExplosion();
            
            // Послание
            setTimeout(function() {
                secretMessage.classList.add('show');
            }, 500);
            
            // Текст кнопки
            setTimeout(function() {
                magicButton.textContent = 'Я тебя люблю! 💕';
                magicButton.style.background = 'linear-gradient(135deg, #ff6b9d 0%, #ff8bb5 50%, #ffa5c8 100%)';
            }, 1000);
        } else {
            // Еще взрыв
            createHeartsExplosion();
        }
    });
    
    // Взрыв сердечек
    function createHeartsExplosion() {
        const buttonRect = magicButton.getBoundingClientRect();
        const buttonCenterX = buttonRect.left + buttonRect.width / 2;
        const buttonCenterY = buttonRect.top + buttonRect.height / 2;
        
        const numberOfHearts = 30;
        
        for (let i = 0; i < numberOfHearts; i++) {
            createFlyingHeart(buttonCenterX, buttonCenterY);
        }
    }
    
    // Летящее сердечко
    function createFlyingHeart(startX, startY) {
        const heart = document.createElement('div');
        heart.className = 'flying-heart';
        
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        
        heart.style.left = startX + 'px';
        heart.style.top = startY + 'px';
        
        const angle = Math.random() * Math.PI * 2;
        const distance = 200 + Math.random() * 300;
        
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        heart.style.setProperty('--tx', tx + 'px');
        heart.style.setProperty('--ty', ty + 'px');
        
        heartsExplosion.appendChild(heart);
        
        setTimeout(function() {
            heart.remove();
        }, 2000);
    }
    
    // Фоновые сердечки
    createBackgroundHearts();
    
    function createBackgroundHearts() {
        const heartsContainer = document.querySelector('.hearts-background');
        const numberOfBgHearts = 15;
        
        for (let i = 0; i < numberOfBgHearts; i++) {
            const heart = document.createElement('div');
            heart.textContent = '💗';
            heart.style.position = 'absolute';
            heart.style.fontSize = (20 + Math.random() * 20) + 'px';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = Math.random() * 100 + '%';
            heart.style.opacity = 0.15 + Math.random() * 0.15;
            heart.style.animation = `floatingHearts ${10 + Math.random() * 10}s infinite ease-in-out`;
            heart.style.animationDelay = Math.random() * 5 + 's';
            
            heartsContainer.appendChild(heart);
        }
    }
    
    // Кнопка музыки
    const musicButton = document.createElement('button');
    musicButton.textContent = '🎵 Выключить музыку';
    musicButton.style.position = 'fixed';
    musicButton.style.bottom = '20px';
    musicButton.style.right = '20px';
    musicButton.style.padding = '15px 25px';
    musicButton.style.border = 'none';
    musicButton.style.borderRadius = '30px';
    musicButton.style.background = 'rgba(255, 158, 183, 0.9)';
    musicButton.style.color = 'white';
    musicButton.style.cursor = 'pointer';
    musicButton.style.fontSize = '1em';
    musicButton.style.fontFamily = 'Georgia, serif';
    musicButton.style.boxShadow = '0 4px 15px rgba(212, 85, 127, 0.3)';
    musicButton.style.zIndex = '1000';
    musicButton.style.transition = 'all 0.3s ease';
    musicButton.style.opacity = '0';
    musicButton.style.pointerEvents = 'none';
    
    document.body.appendChild(musicButton);
    
    let musicPlaying = true;
    
    // Показ кнопки
    unlockButton.addEventListener('click', function() {
        setTimeout(function() {
            musicButton.style.opacity = '1';
            musicButton.style.pointerEvents = 'auto';
        }, 1000);
    });
    
    musicButton.addEventListener('click', function() {
        if (musicPlaying) {
            bgMusic.pause();
            musicButton.textContent = '🎵 Включить музыку';
            musicPlaying = false;
        } else {
            bgMusic.play();
            musicButton.textContent = '🎵 Выключить музыку';
            musicPlaying = true;
        }
    });
    
    musicButton.addEventListener('mouseenter', function() {
        musicButton.style.transform = 'scale(1.1)';
    });
    
    musicButton.addEventListener('mouseleave', function() {
        musicButton.style.transform = 'scale(1)';
    });
    
    // Параллакс
    document.addEventListener('mousemove', function(e) {
        const hearts = document.querySelectorAll('.hearts-background > div');
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        hearts.forEach(function(heart, index) {
            const speed = (index + 1) * 0.5;
            const x = (mouseX - 0.5) * speed * 20;
            const y = (mouseY - 0.5) * speed * 20;
            
            heart.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
    
    // Скролл анимация
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Карточки
    const cards = document.querySelectorAll('.reason-card, .memory-card');
    cards.forEach(function(card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
    
});

// Загрузка страницы
window.addEventListener('load', function() {
    console.log('💕 Сайт-валентинка загружен! 💕');
    
    setTimeout(function() {
        const title = document.querySelector('.main-title');
        title.style.transform = 'scale(1.05)';
        setTimeout(function() {
            title.style.transform = 'scale(1)';
        }, 300);
    }, 500);
});
