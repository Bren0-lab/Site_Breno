document.addEventListener('DOMContentLoaded', function() {

    // ---------------------------------------------
    // BLOCO 1: ROLAGEM SUAVE PARA AS SEÇÕES
    // ---------------------------------------------
    function smoothScrollWithOffset(event) {
        event.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            const header = document.querySelector('.main-header');
            const headerHeight = header ? header.offsetHeight : 0;
            const targetPosition = targetElement.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }

    document.querySelectorAll('.main-nav a[href^="#"], .cta-button[href^="#"]').forEach(link => {
        link.addEventListener('click', smoothScrollWithOffset);
    });


    // ---------------------------------------------
    // BLOCO 2: LÓGICA DO CARROSSEL DA AGENDA
    // ---------------------------------------------
    const carousel = document.getElementById('agenda-carousel');
    const prevBtn = document.getElementById('prev-show');
    const nextBtn = document.getElementById('next-show');

    if (carousel && prevBtn && nextBtn) {
        const scrollAmount = 350; // Largura do card + gap

        prevBtn.addEventListener('click', () => {
            carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });

        nextBtn.addEventListener('click', () => {
            carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });
    }


    // ---------------------------------------------
    // BLOCO 3: LÓGICA DO BOTÃO "VOLTAR AO TOPO"
    // ---------------------------------------------
    const backToTopBtn = document.getElementById('back-to-top-btn');

    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });

        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ---------------------------------------------
    // BLOCO 4: LÓGICA DO LIGHTBOX DE VÍDEO
    // ---------------------------------------------
    const videoCards = document.querySelectorAll('.video-card');
    const lightbox = document.getElementById('video-lightbox');
    const closeButton = document.getElementById('close-lightbox');
    const youtubePlayer = document.getElementById('youtube-player');

    if (lightbox && closeButton && youtubePlayer) {
        videoCards.forEach(card => {
            card.addEventListener('click', () => {
                const videoId = card.getAttribute('data-video-id');
                if (videoId && !videoId.includes('AQUI')) {
                    youtubePlayer.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
                    lightbox.classList.add('show');
                }
            });
        });

        const closeLightbox = () => {
            youtubePlayer.src = ''; // Para o vídeo de tocar
            lightbox.classList.remove('show');
        };

        closeButton.addEventListener('click', closeLightbox);

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }
    
    // ---------------------------------------------
    // BLOCO 5: LÓGICA DO FORMULÁRIO DE CONTATO (ADICIONADO)
    // ---------------------------------------------
    const showFormBtn = document.getElementById('show-form-btn');
    const formWrapper = document.getElementById('contact-form-wrapper');

    if (showFormBtn && formWrapper) {
        showFormBtn.addEventListener('click', () => {
            formWrapper.classList.toggle('visible');
        });
    }

});