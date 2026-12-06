document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');

if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
    themeToggle.checked = true;
}

themeToggle.addEventListener('change', () => {
    if (themeToggle.checked) {
        document.body.classList.add('light-mode');
        localStorage.setItem('theme', 'light');
    } else {
        document.body.classList.remove('light-mode');
        localStorage.setItem('theme', 'dark');
    }
});

    const canvas = document.createElement('canvas');
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const particles = [];
    const particleCount = 150; 

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.radius = Math.random() * 2 + 1;
            this.speedX = (Math.random() - 0.5) * 2;
            this.speedY = (Math.random() - 0.5) * 2;
            
            // Меняем базовый цвет в зависимости от темы
            if (document.body.classList.contains('light-mode')) {
                this.color = `rgba(255, 138, 0, ${Math.random() * 0.7})`;
            } else {
                this.color = `rgba(0, 255, 135, ${Math.random() * 0.7})`;
            }
            
            this.opacity = Math.random() * 0.7 + 0.3;
            this.baseOpacity = this.opacity;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;

            this.opacity = this.baseOpacity * (0.5 + Math.sin(Date.now() * 0.001) * 0.5);
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            
            // Меняем цвет частиц в зависимости от темы
            if (document.body.classList.contains('light-mode')) {
                // Оранжевые частицы для светлой темы
                ctx.fillStyle = `rgba(255, 138, 0, ${this.opacity})`;
            } else {
                // Зеленые частицы для темной темы
                ctx.fillStyle = `rgba(0, 255, 135, ${this.opacity})`;
            }
            
            ctx.fill();
        }
    }

    function init() {
        particles.length = 0; 
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        requestAnimationFrame(animate);
    }

    const modal = document.getElementById('courseModal');
    const learnMoreBtn = document.getElementById('learnMoreBtn');
    const closeBtn = document.querySelector('.close-btn');
    let scrollPosition = 0;

    function lockScroll() {
        scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
        document.body.style.position = 'fixed';
        document.body.style.top = `-${scrollPosition}px`;
        document.body.style.left = '0';
        document.body.style.right = '0';
        document.body.style.width = '100%';
        document.body.style.touchAction = 'none';
        // Блокируем touchmove на фоне
        document.addEventListener('touchmove', preventTouch, { passive: false });
    }

    function unlockScroll() {
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.left = '';
        document.body.style.right = '';
        document.body.style.width = '';
        document.body.style.touchAction = '';
        document.removeEventListener('touchmove', preventTouch);
        window.scrollTo(0, scrollPosition);
    }

    function preventTouch(e) {
        // Разрешаем скролл внутри модалки
        if (e.target.closest('.modal-content')) return;
        e.preventDefault();
    }

    function openModal() {
        modal.style.display = 'flex';
        lockScroll();
    }

    function closeModal() {
        modal.style.display = 'none';
        unlockScroll();
    }

    learnMoreBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    init();
    animate();


    

});


// Плавная прокрутка для меню
document.querySelectorAll('.menu-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Гамбургер меню для мобильных
const menuHamburger = document.getElementById('menuHamburger');
const menuMobile = document.getElementById('menuMobile');

if (menuHamburger && menuMobile) {
    menuHamburger.addEventListener('click', function(e) {
        e.stopPropagation();
        this.classList.toggle('active');
        menuMobile.classList.toggle('active');
    });
    
    // Закрываем меню при клике на ссылку
    document.querySelectorAll('.menu-links-mobile a').forEach(link => {
        link.addEventListener('click', function() {
            menuHamburger.classList.remove('active');
            menuMobile.classList.remove('active');
        });
    });
    
    // Закрываем меню при клике вне его
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.fixed-menu')) {
            menuHamburger.classList.remove('active');
            menuMobile.classList.remove('active');
        }
    });
}

// Усиленная блокировка консоли разработчика
(function() {
    'use strict';
    
    // Разрешенные локальные хосты
    function isLocalHost() {
        const hostname = window.location.hostname;
        const protocol = window.location.protocol;
        
        // Все локальные протоколы и адреса
        if (protocol === 'file:') return true;
        if (hostname === '') return true;
        if (hostname === 'localhost') return true;
        if (hostname === '127.0.0.1') return true;
        if (hostname.startsWith('192.168.')) return true;
        if (hostname.startsWith('10.0.')) return true;
        if (hostname.startsWith('172.')) return true;
        if (hostname.endsWith('.local')) return true;
        
        return false;
    }
    
    const isLocal = isLocalHost();
    
    if (!isLocal) {
        console.log('🔒 Активирована защита Pulse Academy');
        
        // === БЛОКИРОВКА КЛАВИШ ===
        document.addEventListener('keydown', function(e) {
            // F12
            if (e.key === 'F12') {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }
            
            // Ctrl+Shift+I
            if (e.ctrlKey && e.shiftKey && e.key === 'I') {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }
            
            // Ctrl+Shift+J
            if (e.ctrlKey && e.shiftKey && e.key === 'J') {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }
            
            // Ctrl+Shift+C
            if (e.ctrlKey && e.shiftKey && e.key === 'C') {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }
            
            // Ctrl+U
            if (e.ctrlKey && e.key === 'U') {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }
            
            // Ctrl+S
            if (e.ctrlKey && e.key === 'S') {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }
            
            // Mac: Cmd+Opt+I, Cmd+Opt+J, Cmd+Opt+C
            if (e.metaKey && e.altKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }
        }, true);
        
        // === БЛОКИРОВКА ПРАВОГО КЛИКА ===
        document.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }, true);
        
        
        // === ОБНАРУЖЕНИЕ ОТКРЫТОЙ КОНСОЛИ ===
        function detectDevTools() {
            const start = Date.now();
            debugger;
            const end = Date.now();
            
            if (end - start > 100) {
                // DevTools открыты
                document.body.innerHTML = `
                    <div style="display: flex; justify-content: center; align-items: center; height: 100vh; background: #0a0a0a; color: white; font-family: Arial, sans-serif;">
                        <div style="text-align: center; padding: 20px;">
                            <h1 style="color: #ff4444; margin-bottom: 20px;">🚫 Инструменты разработчика отключены</h1>
                            <p>В целях безопасности использование DevTools запрещено.</p>
                            <p style="color: #888; margin-top: 20px; font-size: 14px;">Pulse Academy Security System</p>
                        </div>
                    </div>
                `;
                // Бесконечный цикл для блокировки
                setInterval(() => { debugger; }, 100);
            }
        }
        
        // Запускаем обнаружение
        setInterval(detectDevTools, 1000);
        
        // === БЛОКИРОВКА КОНСОЛИ ===
        const originalConsole = {
            log: console.log,
            warn: console.warn,
            error: console.error,
            info: console.info,
            debug: console.debug
        };
        
        // Переопределяем console методы
        console.log = function() {};
        console.warn = function() {};
        console.error = function() {};
        console.info = function() {};
        console.debug = function() {};
        console.clear = function() {};
        
        // Блокируем доступ к console
        Object.defineProperty(window, 'console', {
            get: function() {
                return {
                    log: function() {},
                    warn: function() {},
                    error: function() {},
                    info: function() {},
                    debug: function() {},
                    clear: function() {}
                };
            },
            set: function() {}
        });
        
    } else {
        console.log('🔓 Локальный режим - все инструменты доступны');
    }
// Прелоадер с анимацией прогресса
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    const percElement = document.querySelector('.perc');
    const statusElement = document.querySelector('.status');
    
    if (preloader) {
        let progress = 0;
        const statusMessages = [
            'LOADING MODULES...',
            'INITIALIZING...',
            'CONNECTING TO BLOCKCHAIN...',
            'PULSE ACTIVE...',
            'READY...'
        ];
        
        let msgIndex = 0;
        
        const interval = setInterval(() => {
            if (progress < 100) {
                progress += Math.floor(Math.random() * 15) + 5;
                if (progress > 100) progress = 100;
                if (percElement) percElement.textContent = progress + '%';
                
                if (progress > 30 && msgIndex === 0) {
                    msgIndex = 1;
                    if (statusElement) statusElement.textContent = statusMessages[1];
                }
                if (progress > 60 && msgIndex === 1) {
                    msgIndex = 2;
                    if (statusElement) statusElement.textContent = statusMessages[2];
                }
                if (progress > 85 && msgIndex === 2) {
                    msgIndex = 3;
                    if (statusElement) statusElement.textContent = statusMessages[3];
                }
            } else {
                clearInterval(interval);
                if (statusElement) statusElement.textContent = statusMessages[4];
                
                setTimeout(() => {
                    preloader.style.opacity = '0';
                    setTimeout(() => {
                        preloader.style.display = 'none';
                    }, 800);
                }, 400);
            }
        }, 60);
    }
});
    
// ========== ОТСЛЕЖИВАНИЕ КЛИКОВ ДЛЯ ЯНДЕКС.МЕТРИКИ ==========
document.addEventListener('DOMContentLoaded', function() {
    // 1. Клик по бесплатному курсу
    const freeCourseBtn = document.querySelector('.free-course .cta-button');
    if (freeCourseBtn) {
        freeCourseBtn.addEventListener('click', function() {
            if (typeof ym !== 'undefined') {
                ym(108437518, 'reachGoal', 'click_free_course');
                console.log('✅ Метрика: клик на бесплатный курс');
            }
        });
    }
    
    // 2. Клик по платному курсу (Узнать больше)
    const proCourseBtn = document.getElementById('learnMoreBtn');
    if (proCourseBtn) {
        proCourseBtn.addEventListener('click', function() {
            if (typeof ym !== 'undefined') {
                ym(108437518, 'reachGoal', 'click_pro_course');
                console.log('✅ Метрика: клик на платный курс (Узнать больше)');
            }
        });
    }
    
    // 3. Клик по кнопке "Получить доступ" в модальном окне
    const modalBtn = document.querySelector('.modal .cta-button');
    if (modalBtn) {
        modalBtn.addEventListener('click', function() {
            if (typeof ym !== 'undefined') {
                ym(108437518, 'reachGoal', 'click_modal_access');
                console.log('✅ Метрика: клик на Получить доступ (модалка)');
            }
        });
    }
    
    // 4. Клик по кнопке "Перейти в бота" (секция Telegram)
    const botBtns = document.querySelectorAll('.bot-btn, .social-links a[href*="t.me"]');
    botBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (typeof ym !== 'undefined') {
                ym(108437518, 'reachGoal', 'click_bot');
                console.log('✅ Метрика: переход в бота');
            }
        });
    });
});

// ========== ОТСЛЕЖИВАНИЕ КЛИКОВ ДЛЯ GOOGLE ANALYTICS 4 ==========
document.addEventListener('DOMContentLoaded', function() {
    // Функция для отправки событий в GA4
    function sendGAEvent(eventName) {
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, {
                'event_category': 'button_click',
                'event_label': eventName
            });
            console.log('✅ GA4: ' + eventName);
        }
    }
    
    // 1. Клик по бесплатному курсу
    const freeCourseBtn = document.querySelector('.free-course .cta-button');
    if (freeCourseBtn) {
        freeCourseBtn.addEventListener('click', () => sendGAEvent('click_free_course'));
    }
    
    // 2. Клик по платному курсу (Узнать больше)
    const proCourseBtn = document.getElementById('learnMoreBtn');
    if (proCourseBtn) {
        proCourseBtn.addEventListener('click', () => sendGAEvent('click_pro_course'));
    }
    
    // 3. Клик по кнопке "Получить доступ" в модалке
    const modalBtn = document.querySelector('.modal .cta-button');
    if (modalBtn) {
        modalBtn.addEventListener('click', () => sendGAEvent('click_modal_access'));
    }
    
    // 4. Клик по кнопке "Перейти в бота"
    const botBtns = document.querySelectorAll('.bot-btn, .social-links a[href*="t.me"]');
    botBtns.forEach(btn => {
        btn.addEventListener('click', () => sendGAEvent('click_bot'));
    });
});

// ========================================
// ЗАГРУЗКА ОЦЕНОК ДЛЯ ДВУХ КУРСОВ
// ========================================

async function loadCourseRating() {
    try {
        // Ссылка на JSON в твоём репозитории
        const response = await fetch('https://raw.githubusercontent.com/Oksyoldev/pulse-ratings/main/rating_stats.json');
        
        if (!response.ok) {
            console.log('⏳ Файл с оценками пока не создан (GitHub Actions обновит)');
            return;
        }
        
        const data = await response.json();
        
        // Обновляем БЕСПЛАТНЫЙ курс
        if (data.free && data.free.count > 0) {
            updateRatingDisplay('free', data.free.average, data.free.count);
        } else {
            updateRatingDisplay('free', 0, 0);
        }
        
        // Обновляем ПЛАТНЫЙ курс
        if (data.pro && data.pro.count > 0) {
            updateRatingDisplay('pro', data.pro.average, data.pro.count);
        } else {
            updateRatingDisplay('pro', 0, 0);
        }
        
        console.log(`✅ Оценки загружены: бесплатный ${data.free?.average || 0}⭐ (${data.free?.count || 0} оценок), платный ${data.pro?.average || 0}⭐ (${data.pro?.count || 0} оценок)`);
        
    } catch(e) {
        console.log('⚠️ Не удалось загрузить оценки:', e);
    }
}

// ========== ЗАГРУЗКА РЕАЛЬНЫХ ОТЗЫВОВ (СЛАЙДЕР) ==========
let allReviews = [];
let sliderIndex = 0;
let sliderPerView = 3;
let sliderTotalPages = 1;

async function loadRealReviews() {
    const container = document.getElementById('reviews-container');
    if (!container) return;

    const isLocal = window.location.hostname === 'localhost'
                 || window.location.hostname === '127.0.0.1'
                 || window.location.protocol === 'file:';

    const reviewsUrl = isLocal
        ? 'data/reviews.json'
        : 'https://raw.githubusercontent.com/Oksyoldev/pulse-ratings/main/reviews.json';

    try {
        const response = await fetch(reviewsUrl);

        if (!response.ok) {
            container.innerHTML = '<div class="loading-reviews">📭 Пока нет отзывов. Будь первым!</div>';
            return;
        }

        const data = await response.json();

        // Поддерживаем форматы: массив, { reviews: [] }, { free: {...}, pro: {...} }
        let reviews = [];
        if (Array.isArray(data)) {
            reviews = data;
        } else if (Array.isArray(data.reviews)) {
            reviews = data.reviews;
        } else if (data.free || data.pro) {
            const freeList = (data.free && Array.isArray(data.free.reviews)) ? data.free.reviews : [];
            const proList  = (data.pro  && Array.isArray(data.pro.reviews))  ? data.pro.reviews  : [];
            reviews = [...freeList, ...proList];
        }

        if (!reviews.length) {
            container.innerHTML = '<div class="loading-reviews">📭 Пока нет отзывов. Оставь свой в Telegram боте!</div>';
            return;
        }

        // Нормализуем + сортируем по дате (свежие сверху)
        allReviews = reviews
            .map(r => ({
                name: r.name || r.username || 'Гость',
                review: r.review || '',
                rating: r.rating || 0,
                photo_url: r.photo_url || null,
                date: r.date || null
            }))
            .filter(r => r.review && r.review.trim().length > 0)
            .sort((a, b) => {
                const da = a.date ? new Date(a.date).getTime() : 0;
                const db = b.date ? new Date(b.date).getTime() : 0;
                return db - da;
            });

        if (!allReviews.length) {
            container.innerHTML = '<div class="loading-reviews">📭 Пока нет отзывов. Оставь свой в Telegram боте!</div>';
            return;
        }

        container.innerHTML = '';
        buildReviewCards();
        initSlider();

        console.log(`✅ Загружено ${allReviews.length} отзывов`);

    } catch (e) {
        console.log('⚠️ Ошибка загрузки отзывов:', e);
        container.innerHTML = '<div class="loading-reviews">⚠️ Не удалось загрузить отзывы. Попробуйте позже.</div>';
    }
}

function buildReviewCards() {
    const container = document.getElementById('reviews-container');
    if (!container) return;
    container.innerHTML = '';

    allReviews.forEach(review => {
        const card = document.createElement('div');
        card.className = 'review-card';

        let dateStr = 'недавно';
        if (review.date) {
            const d = new Date(review.date);
            if (!isNaN(d)) dateStr = d.toLocaleDateString('ru-RU');
        }

        let starsHtml = '';
        if (review.rating > 0) {
            starsHtml = '<div class="review-rating" aria-label="Оценка ' + review.rating + ' из 5">'
                      + '★'.repeat(review.rating) + '</div>';
        }

        let avatarHtml = '';
        if (review.photo_url) {
            avatarHtml = `<img src="${review.photo_url}" class="review-photo" alt="${escapeHtml(review.name)}"
                onerror="this.style.display='none'; this.parentElement.innerHTML='<div class=\\'review-initials\\'>${getInitials(review.name)}</div>'">`;
        } else {
            avatarHtml = `<div class="review-initials">${getInitials(review.name)}</div>`;
        }

        card.innerHTML = `
            <div class="review-avatar">${avatarHtml}</div>
            <div class="review-content">
                <div class="review-name">${escapeHtml(review.name)}</div>
                ${starsHtml}
                <div class="review-text">"${escapeHtml(review.review)}"</div>
                <div class="review-date" data-date="${dateStr}"></div>
            </div>
        `;
        container.appendChild(card);
    });
}

function initSlider() {
    const track = document.getElementById('reviews-container');
    const viewport = document.getElementById('reviewsViewport');
    const prevBtn = document.getElementById('reviewsPrev');
    const nextBtn = document.getElementById('reviewsNext');
    const dotsWrap = document.getElementById('reviewsDots');
    if (!track || !viewport) return;

    function calcPerView() {
        const w = window.innerWidth;
        if (w <= 640) return 1;
        if (w <= 1024) return 2;
        return 3;
    }

    function layout() {
        sliderPerView = calcPerView();
        const cards = track.querySelectorAll('.review-card');
        if (!cards.length) return;

        const gap = 14;
        const viewportWidth = viewport.clientWidth;
        const cardWidth = (viewportWidth - gap * (sliderPerView - 1)) / sliderPerView;

        cards.forEach(c => {
            c.style.width = cardWidth + 'px';
        });

        sliderTotalPages = Math.max(1, Math.ceil(allReviews.length / sliderPerView));
        if (sliderIndex > sliderTotalPages - 1) sliderIndex = sliderTotalPages - 1;

        updateDots();
        updatePosition();
    }

    function updatePosition() {
        const cards = track.querySelectorAll('.review-card');
        if (!cards.length) return;
        const cardWidth = cards[0].offsetWidth;
        const gap = 14;
        const offset = -(sliderIndex * sliderPerView * (cardWidth + gap));
        track.style.transform = `translateX(${offset}px)`;

        if (prevBtn) prevBtn.disabled = sliderIndex === 0;
        if (nextBtn) nextBtn.disabled = sliderIndex >= sliderTotalPages - 1;

        if (dotsWrap) {
            dotsWrap.querySelectorAll('.reviews-dot').forEach((d, i) => {
                d.classList.toggle('active', i === sliderIndex);
            });
        }
    }

    function updateDots() {
        if (!dotsWrap) return;
        dotsWrap.innerHTML = '';
        for (let i = 0; i < sliderTotalPages; i++) {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'reviews-dot' + (i === sliderIndex ? ' active' : '');
            dot.setAttribute('aria-label', `Страница ${i + 1}`);
            dot.addEventListener('click', () => {
                sliderIndex = i;
                updatePosition();
            });
            dotsWrap.appendChild(dot);
        }
    }

    if (prevBtn) {
        prevBtn.onclick = () => {
            if (sliderIndex > 0) {
                sliderIndex--;
                updatePosition();
            }
        };
    }
    if (nextBtn) {
        nextBtn.onclick = () => {
            if (sliderIndex < sliderTotalPages - 1) {
                sliderIndex++;
                updatePosition();
            }
        };
    }

    // Свайп на мобилке
    let touchStartX = 0;
    let touchEndX = 0;
    viewport.ontouchstart = (e) => {
        touchStartX = e.changedTouches[0].screenX;
    };
    viewport.ontouchend = (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) < 40) return;
        if (diff > 0 && sliderIndex < sliderTotalPages - 1) {
            sliderIndex++;
            updatePosition();
        } else if (diff < 0 && sliderIndex > 0) {
            sliderIndex--;
            updatePosition();
        }
    };

    // Клавиатура
    document.addEventListener('keydown', (e) => {
        if (!track.closest('.reviews-content')) return;
        if (e.key === 'ArrowRight' && sliderIndex < sliderTotalPages - 1) {
            sliderIndex++;
            updatePosition();
        } else if (e.key === 'ArrowLeft' && sliderIndex > 0) {
            sliderIndex--;
            updatePosition();
        }
    });

    window.addEventListener('resize', () => {
        const newPerView = calcPerView();
        if (newPerView !== sliderPerView) {
            sliderIndex = 0;
            layout();
        } else {
            layout();
        }
    });

    layout();
}

function getInitials(username) {
    const name = username.replace('@', '');
    if (name.length === 0) return '👤';
    if (name.length === 1) return name.toUpperCase();
    return name.substring(0, 2).toUpperCase();
}

function getReviewAvatar(username) {
    const emojis = ['😊', '🤩', '🎯', '🚀', '💎', '🔥', '⭐', '📚', '💰', '🧠', '💪', '🏆'];
    let hash = 0;
    for (let i = 0; i < username.length; i++) {
        hash = ((hash << 5) - hash) + username.charCodeAt(i);
        hash |= 0;
    }
    return emojis[Math.abs(hash) % emojis.length];
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Запускаем загрузку отзывов при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    loadRealReviews();
    
    // Обновляем отзывы каждые 10 минут (опционально)
    setInterval(loadRealReviews, 10 * 60 * 1000);
});

function updateRatingDisplay(courseType, rating, count) {
    const container = document.getElementById(`${courseType}-course-rating`);
    if (!container) return;
    
    const valueSpan = container.querySelector('.rating-value');
    const starsDiv = container.querySelector('.rating-stars');
    const countSpan = container.querySelector('.count-number');
    
    if (valueSpan) {
        valueSpan.textContent = rating.toFixed(1);
    }
    
    if (countSpan) {
        countSpan.textContent = count;
    }
    
    if (starsDiv) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        let starsHtml = '';
        
        for (let i = 1; i <= 5; i++) {
            if (i <= fullStars) {
                starsHtml += '★';
            } else if (i === fullStars + 1 && hasHalfStar) {
                starsHtml += '½';
            } else {
                starsHtml += '☆';
            }
        }
        starsDiv.innerHTML = starsHtml;
    }
}

// Переключение между курсами
function initRatingTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.rating-content');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const courseType = tab.getAttribute('data-course');
            
            // Обновляем активный таб
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Показываем нужный контент
            contents.forEach(content => content.classList.remove('active'));
            const activeContent = document.getElementById(`${courseType}-course-rating`);
            if (activeContent) {
                activeContent.classList.add('active');
            }
        });
    });
}

// ========================================
// ОТКРЫТИЕ МОДАЛКИ ПРОДВИНУТОГО КУРСА ИЗ БЛОКА ПРОЗРАЧНОСТИ
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const courseModal = document.getElementById('courseModal');
    const proModalTriggers = document.querySelectorAll('.open-pro-modal');

    if (courseModal && proModalTriggers.length > 0) {
        proModalTriggers.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();

                // Блокировка скролла фона
                const scrollPos = window.pageYOffset || document.documentElement.scrollTop;
                courseModal.dataset.scrollPos = scrollPos;
                document.documentElement.style.overflow = 'hidden';
                document.body.style.overflow = 'hidden';
                document.body.style.position = 'fixed';
                document.body.style.top = `-${scrollPos}px`;
                document.body.style.left = '0';
                document.body.style.right = '0';
                document.body.style.width = '100%';
                document.body.style.touchAction = 'none';

                function preventTouch(e) {
                    if (e.target.closest('.modal-content')) return;
                    e.preventDefault();
                }
                courseModal._preventTouch = preventTouch;
                document.addEventListener('touchmove', preventTouch, { passive: false });

                courseModal.style.display = 'flex';

                if (typeof ym !== 'undefined') {
                    ym(108437518, 'reachGoal', 'click_pro_course');
                }

                if (typeof gtag !== 'undefined') {
                    gtag('event', 'click_pro_course', {
                        'event_category': 'button_click',
                        'event_label': 'transparency_section_pro'
                    });
                }
            });
        });
    }

    // Закрытие с восстановлением
    if (courseModal) {
        function closeFromFaq() {
            const scrollPos = parseInt(courseModal.dataset.scrollPos || '0', 10);
            courseModal.style.display = 'none';
            document.documentElement.style.overflow = '';
            document.body.style.overflow = '';
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.left = '';
            document.body.style.right = '';
            document.body.style.width = '';
            document.body.style.touchAction = '';
            if (courseModal._preventTouch) {
                document.removeEventListener('touchmove', courseModal._preventTouch);
                courseModal._preventTouch = null;
            }
            window.scrollTo(0, scrollPos);
        }

        const closeBtn2 = courseModal.querySelector('.close-btn');
        if (closeBtn2) {
            closeBtn2.addEventListener('click', closeFromFaq);
        }

        courseModal.addEventListener('click', function(e) {
            if (e.target === courseModal) {
                closeFromFaq();
            }
        });
    }
});

// ========================================
// iOS Safari: плавный скролл по якорям (fix перезагрузки)
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#top') return;

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();

            const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });

            // Обновляем URL без перезагрузки (для истории)
            if (history.pushState) {
                history.pushState(null, '', href);
            }
        });
    });
});

// ========================================
// FAQ — аккордеон: открыт только один
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-accordion .faq-item');
    if (!faqItems.length) return;

    faqItems.forEach(item => {
        item.addEventListener('toggle', function() {
            if (this.open) {
                faqItems.forEach(other => {
                    if (other !== this && other.open) {
                        other.open = false;
                    }
                });
            }
        });
    });
});

// Запускаем всё при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    loadCourseRating();
    initRatingTabs();
    
    // Обновляем каждые 5 минут, если страница открыта
    setInterval(loadCourseRating, 5 * 60 * 1000);
});


})();