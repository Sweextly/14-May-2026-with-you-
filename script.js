document.addEventListener('DOMContentLoaded', () => {
    // Generate floating hearts
    const heartsContainer = document.getElementById('hearts-container');
    const heartIcons = ['fa-heart', 'fa-star', 'fa-heart'];
    
    function createHeart() {
        const heart = document.createElement('i');
        // Randomly pick icon
        const iconClass = heartIcons[Math.floor(Math.random() * heartIcons.length)];
        heart.classList.add('fas', iconClass, 'heart');
        
        // Randomize position, size, and animation duration
        const size = Math.random() * 20 + 10; // 10px to 30px
        const left = Math.random() * 100; // 0% to 100%
        const duration = Math.random() * 3 + 3; // 3s to 6s
        const opacity = Math.random() * 0.5 + 0.3; // 0.3 to 0.8
        
        heart.style.fontSize = `${size}px`;
        heart.style.left = `${left}vw`;
        heart.style.animationDuration = `${duration}s`;
        heart.style.opacity = opacity;
        
        // Random pastel colors
        const colors = ['#ffb6c1', '#ff69b4', '#ffc0cb', '#da70d6'];
        heart.style.color = colors[Math.floor(Math.random() * colors.length)];
        
        heartsContainer.appendChild(heart);
        
        // Remove heart after animation completes
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }
    
    // Create new heart every 400ms
    setInterval(createHeart, 400);

    // Smooth scrolling for anchor links and reveal main content
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            // Si es el botón principal del Hero
            if (this.classList.contains('btn-primary')) {
                const mainContent = document.getElementById('main-content');
                if (mainContent && mainContent.classList.contains('hidden-content')) {
                    // Revelar el contenido
                    mainContent.classList.remove('hidden-content');
                    mainContent.classList.add('show-content');
                    
                    // Esperar un instante para que el navegador procese el "display: block" antes del scroll
                    setTimeout(() => {
                        const target = document.querySelector(this.getAttribute('href'));
                        if (target) {
                            target.scrollIntoView({ behavior: 'smooth' });
                        }
                    }, 50);
                    return; // Terminamos aquí
                }
            }

            // Comportamiento normal para otros enlaces o si ya está visible
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add scroll animation (fade-in) for elements
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reasons-list li, .letter-container').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    // Lógica para el Sobre 3D
    const envelopeWrapper = document.getElementById('envelope-wrapper');

    if (envelopeWrapper) {
        // Abrir/Cerrar al hacer clic directamente en el sobre ÚNICAMENTE
        envelopeWrapper.addEventListener('click', () => {
            envelopeWrapper.classList.toggle('open');
        });
    }
});
