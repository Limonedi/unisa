document.addEventListener('DOMContentLoaded', function() {

    // ======================= NAVBAR RESPONSIVE Y TRANSPARENTE =======================
    const hamburger = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.nav-links');
    const dropdown = document.querySelector('.dropdown');
    const header = document.querySelector('header');

    // Efecto de scroll para el navbar transparente (deshabilitado para desktop)
    function handleScroll() {
        // Solo aplicar efecto de scroll en móviles
        if (window.innerWidth <= 768) {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    }

    // Escuchar el evento scroll con throttling para mejor rendimiento
    let ticking = false;
    function throttledScroll() {
        if (!ticking) {
            requestAnimationFrame(function() {
                handleScroll();
                ticking = false;
            });
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', throttledScroll);

    // Menú hamburguesa
    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        navLinks.classList.toggle('active');
    });
    document.addEventListener('click', (e) => {
        if(
            !navLinks.contains(e.target) &&
            !hamburger.contains(e.target)
        ){
        navLinks.classList.remove('active');
        }
    });

    // Desplegable en móvil (para evitar que el hover de PC interfiera)
    if (dropdown) {
        dropdown.addEventListener('click', (e) => {
            // Solo activa el desplegable en vista móvil
            if (window.innerWidth <= 768) {
                 // Previene que el enlace principal navegue
                e.preventDefault();
                dropdown.classList.toggle('active');
            }
        });
    }

    // ======================= SLIDER MEJORADO =======================
    const slides = document.querySelectorAll('.slide');
    const nextBtn = document.querySelector('.next');
    const prevBtn = document.querySelector('.prev');
    const indicators = document.querySelectorAll('.indicator');
    let currentIndex = 0;
    let slideInterval;

    // Verificar que los elementos del slider existan
    if (slides.length === 0) {
        console.warn('No se encontraron slides en el slider');
        return;
    }

    function showSlide(index) {
        // Remover clase active de todos los slides e indicadores
        slides.forEach((slide) => {
            slide.classList.remove('active');
        });
        indicators.forEach((indicator) => {
            indicator.classList.remove('active');
        });

        // Agregar clase active al slide e indicador actual
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        showSlide(currentIndex);
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        showSlide(currentIndex);
    }

    function goToSlide(index) {
        currentIndex = index;
        showSlide(currentIndex);
    }

    // Event listeners para los botones de navegación
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetInterval();
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetInterval();
        });
    }

    // Event listeners para los indicadores
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            goToSlide(index);
            resetInterval();
        });
    });

    // Pausar autoplay cuando el mouse está sobre el slider
    const slider = document.querySelector('#hero-slider');
    if (slider) {
        slider.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });

        slider.addEventListener('mouseleave', () => {
            startInterval();
        });
    }

    // Autoplay del slider
    function startInterval() {
        slideInterval = setInterval(nextSlide, 6000); // Cambia de slide cada 6 segundos
    }

    function resetInterval() {
        clearInterval(slideInterval);
        startInterval();
    }
    
    // Inicializar slider
    if (slides.length > 0) {
        showSlide(currentIndex);
        startInterval();
        console.log('Slider inicializado correctamente con', slides.length, 'slides');
    }

    // Navegación con teclado
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
            resetInterval();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            resetInterval();
        }
    });

    // ======================= NAVEGACIÓN SMOOTH SCROLL =======================
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.visitador-section');

    // Función para hacer scroll suave
    function smoothScrollTo(target) {
        const targetElement = document.querySelector(target);
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 120; // Ajustar por la navegación sticky
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    // Event listeners para los botones de navegación
    navButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const target = button.getAttribute('href');
            smoothScrollTo(target);
        });
    });

    // Función para actualizar el botón activo basado en la posición del scroll
    function updateActiveNavButton() {
        const scrollPosition = window.scrollY + 150; // Offset para mejor detección

        sections.forEach((section, index) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            // Verificar si estamos en la sección actual
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Remover clase active de todos los botones
                navButtons.forEach(btn => btn.classList.remove('active'));
                
                // Agregar clase active al botón correspondiente
                const activeButton = document.querySelector(`[href="#${sectionId}"]`);
                if (activeButton) {
                    activeButton.classList.add('active');
                }
            }
        });
    }

    // Escuchar el evento scroll para actualizar la navegación
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(updateActiveNavButton, 10);
    });

    // Inicializar la navegación
    updateActiveNavButton();

    // ======================= BOTÓN WHATSAPP FLOTANTE =======================
    const whatsappBtn = document.querySelector('.whatsapp-btn');
    
    if (whatsappBtn) {
        // Agregar efecto de pulso al botón
        whatsappBtn.addEventListener('mouseenter', () => {
            whatsappBtn.style.animation = 'pulse 1s infinite';
        });
        
        whatsappBtn.addEventListener('mouseleave', () => {
            whatsappBtn.style.animation = 'none';
        });
        
        // Agregar efecto de click
        whatsappBtn.addEventListener('click', (e) => {
            // Crear efecto de onda al hacer click
            const ripple = document.createElement('span');
            const rect = whatsappBtn.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            whatsappBtn.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
        
        // Mostrar/ocultar botón basado en scroll
        let lastScrollTop = 0;
        const whatsappFloat = document.querySelector('.whatsapp-float');
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Ocultar botón cuando se hace scroll hacia abajo rápidamente
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                whatsappFloat.style.transform = 'translateY(100px)';
                whatsappFloat.style.opacity = '0';
            } else {
                whatsappFloat.style.transform = 'translateY(0)';
                whatsappFloat.style.opacity = '1';
            }
            
            lastScrollTop = scrollTop;
        });
    }

    // Agregar animación de pulso al CSS dinámicamente
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // ======================= MALLA CURRICULAR - ENFERMERÍA =======================
    
    // Función para inicializar la funcionalidad de malla curricular
    function initMallaCurricular() {
        const mallaNavButtons = document.querySelectorAll('.malla-nav-btn');
        const mallaPeriods = document.querySelectorAll('.malla-period');
        
        // Verificar si estamos en la página de enfermería
        if (mallaNavButtons.length === 0) {
            return; // No estamos en la página de enfermería
        }
        
        console.log('Inicializando malla curricular...');
        console.log('Botones encontrados:', mallaNavButtons.length);
        console.log('Períodos encontrados:', mallaPeriods.length);

        // Función para cambiar el período activo
        function changeMallaPeriod(periodId) {
            console.log('Cambiando a período:', periodId);
            
            // Remover clase active de todos los botones y períodos
            mallaNavButtons.forEach(btn => btn.classList.remove('active'));
            mallaPeriods.forEach(period => period.classList.remove('active'));

            // Agregar clase active al botón y período seleccionado
            const activeButton = document.querySelector(`[data-period="${periodId}"]`);
            const activePeriod = document.getElementById(`period-${periodId}`);

            if (activeButton && activePeriod) {
                activeButton.classList.add('active');
                activePeriod.classList.add('active');
                console.log('Período cambiado exitosamente');
            } else {
                console.error('No se encontró el botón o período:', periodId);
            }
        }

        // Event listeners para los botones de malla curricular
        mallaNavButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const periodId = button.getAttribute('data-period');
                console.log('Botón clickeado:', periodId);
                changeMallaPeriod(periodId);
            });
        });

        // Activar el primer período por defecto
        const firstButton = document.querySelector('.malla-nav-btn[data-period="1-2"]');
        if (firstButton) {
            changeMallaPeriod('1-2');
        }
    }

    // Inicializar la malla curricular después de un pequeño delay para asegurar que el DOM esté listo
    setTimeout(initMallaCurricular, 100);

    // ======================= ANIMACIONES ADICIONALES PARA MALLA CURRICULAR =======================
    
    // Agregar efecto de entrada para los temas cuando se cambia de período
    function addMallaAnimations() {
        const mallaTopics = document.querySelectorAll('.malla-topics li');
        
        mallaTopics.forEach((topic, index) => {
            topic.style.animationDelay = `${index * 0.1}s`;
            topic.classList.add('animate-topic');
        });
    }

    // Observador para animar elementos cuando entran en el viewport
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observar elementos de la malla curricular
    document.querySelectorAll('.malla-topics li, .malla-nav-btn').forEach(el => {
        observer.observe(el);
    });

    // Agregar estilos CSS dinámicos para las animaciones (solo si estamos en la página de enfermería)
    if (document.querySelector('.malla-nav-btn')) {
        const mallaStyles = document.createElement('style');
        mallaStyles.textContent = `
            .malla-topics li {
                opacity: 1;
                transform: translateX(0);
                transition: all 0.3s ease;
            }
            
            .malla-topics li.animate-in {
                opacity: 1;
                transform: translateX(0);
            }
            
            .malla-nav-btn {
                opacity: 1;
                transform: translateY(0);
                transition: all 0.3s ease;
            }
            
            .malla-nav-btn.animate-in {
                opacity: 1;
                transform: translateY(0);
            }
            
            .malla-period {
                opacity: 1;
                transform: translateY(0);
                transition: all 0.4s ease;
            }
            
            .malla-period.active {
                opacity: 1;
                transform: translateY(0);
            }
            
            /* Efecto de hover mejorado para los botones */
            .malla-nav-btn:hover {
                transform: translateY(-3px) scale(1.02);
            }
            
            /* Efecto de pulso para el ícono de check */
            .malla-nav-btn.active i {
                animation: checkPulse 2s infinite;
            }
            
            @keyframes checkPulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.1); }
            }
        `;
        document.head.appendChild(mallaStyles);
    }

});