// ===== АНИМАЦИЯ ПОЯВЛЕНИЯ ЭЛЕМЕНТОВ =====
document.addEventListener('DOMContentLoaded', function() {
    // Плавное появление элементов
    const animateItems = document.querySelectorAll('.gallery-item, .advantage-item, .step');
    
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    animateItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(item);
    });

    // ===== ОБРАБОТКА ФОРМЫ =====
    const form = document.getElementById('orderForm');
    const messageDiv = document.getElementById('formMessage');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Простая валидация
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            
            if (!name || !email || !phone) {
                showMessage('Пожалуйста, заполните все обязательные поля (*)', 'error');
                return;
            }
            
            // Проверка email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showMessage('Пожалуйста, введите корректный email', 'error');
                return;
            }
            
            // Успешная отправка
            showMessage('✨ Спасибо! Ваша заявка отправлена. Я свяжусь с вами в ближайшее время.', 'success');
            form.reset();
            
            // Через 5 секунд скрываем сообщение
            setTimeout(() => {
                messageDiv.style.display = 'none';
            }, 5000);
        });
    }
    
    function showMessage(text, type) {
        messageDiv.textContent = text;
        messageDiv.className = 'form-message ' + type;
        messageDiv.style.display = 'block';
    }

    // ===== ДОБАВЛЯЕМ ТЕНЬ ПРИ СКРОЛЛЕ =====
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            header.style.boxShadow = '0 4px 30px rgba(201, 168, 76, 0.25)';
        } else {
            header.style.boxShadow = '0 4px 20px rgba(201, 168, 76, 0.15)';
        }
        
        lastScroll = currentScroll;
    });

    // ===== ПАРАЛЛАКС ДЛЯ ГЕРОЯ =====
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            hero.style.backgroundPositionY = scrolled * 0.3 + 'px';
        });
    }
});

// ===== АНИМАЦИЯ ДЛЯ КАРТОЧЕК ПРИ НАВЕДЕНИИ =====
// Используем CSS-классы, но добавим дополнительный эффект
document.addEventListener('mouseover', function(e) {
    const galleryItem = e.target.closest('.gallery-item');
    if (galleryItem) {
        // Небольшой эффект для текста
        const title = galleryItem.querySelector('h4');
        if (title) {
            title.style.color = '#c9a84c';
            setTimeout(() => {
                title.style.color = '';
            }, 300);
        }
    }
});
// ===== ЛАЙТБОКС ДЛЯ ГАЛЕРЕИ =====
document.addEventListener('DOMContentLoaded', function() {
    // Создаем элементы для лайтбокса
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.innerHTML = `
        <span class="lightbox-close">&times;</span>
        <img class="lightbox-img" src="" alt="Увеличенное фото">
        <span class="lightbox-prev">&#10094;</span>
        <span class="lightbox-next">&#10095;</span>
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    
    let currentIndex = 0;
    let images = [];

    // Собираем все фото из галереи
    function updateImages() {
        images = document.querySelectorAll('.gallery-image img');
    }
    updateImages();

    // Открытие лайтбокса
    document.querySelectorAll('.gallery-image img').forEach((img, index) => {
        img.addEventListener('click', function(e) {
            e.stopPropagation();
            currentIndex = index;
            openLightbox(this.src);
        });
    });

    function openLightbox(src) {
        lightboxImg.src = src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        updateButtons();
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function changeImage(direction) {
        const total = images.length;
        currentIndex = (currentIndex + direction + total) % total;
        lightboxImg.src = images[currentIndex].src;
        updateButtons();
    }

    function updateButtons() {
        prevBtn.style.display = images.length > 1 ? 'block' : 'none';
        nextBtn.style.display = images.length > 1 ? 'block' : 'none';
    }

    // Закрытие
    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function(e) {
        if (e.target === this) closeLightbox();
    });

    // Переключение
    prevBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        changeImage(-1);
    });

    nextBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        changeImage(1);
    });

    // Клавиши
    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') changeImage(-1);
        if (e.key === 'ArrowRight') changeImage(1);
    });

    // Обновляем список фото при загрузке страницы
    const observer = new MutationObserver(updateImages);
    observer.observe(document.querySelector('.gallery-grid'), { childList: true, subtree: true });

    // Свайп для телефонов
    let touchStartX = 0;
    lightbox.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    });

    lightbox.addEventListener('touchend', function(e) {
        const touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
            changeImage(diff > 0 ? 1 : -1);
        }
    });
});