// Script pour la page galerie avec carrousel
document.addEventListener('DOMContentLoaded', function() {
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const nextButton = document.querySelector('.carousel-btn.next');
    const prevButton = document.querySelector('.carousel-btn.prev');
    const indicators = Array.from(document.querySelectorAll('.indicator'));
    
    let currentIndex = 0;
    const slideWidth = slides[0].getBoundingClientRect().width;

    // Fonction pour déplacer vers une slide spécifique
    function moveToSlide(targetIndex) {
        // Mise à jour de l'index
        currentIndex = targetIndex;
        
        // Déplacement du track
        const moveAmount = -slideWidth * currentIndex;
        track.style.transform = `translateX(${moveAmount}px)`;
        
        // Mise à jour des classes active
        slides.forEach(slide => slide.classList.remove('active'));
        slides[currentIndex].classList.add('active');
        
        indicators.forEach(indicator => indicator.classList.remove('active'));
        indicators[currentIndex].classList.add('active');
        
        // Gestion de la visibilité des boutons
        if (currentIndex === 0) {
            prevButton.style.opacity = '0.5';
            prevButton.style.cursor = 'default';
        } else {
            prevButton.style.opacity = '1';
            prevButton.style.cursor = 'pointer';
        }
        
        if (currentIndex === slides.length - 1) {
            nextButton.style.opacity = '0.5';
            nextButton.style.cursor = 'default';
        } else {
            nextButton.style.opacity = '1';
            nextButton.style.cursor = 'pointer';
        }
    }

    // Bouton suivant
    nextButton.addEventListener('click', function() {
        if (currentIndex < slides.length - 1) {
            moveToSlide(currentIndex + 1);
        }
    });

    // Bouton précédent
    prevButton.addEventListener('click', function() {
        if (currentIndex > 0) {
            moveToSlide(currentIndex - 1);
        }
    });

    // Indicateurs
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            moveToSlide(index);
        });
    });

    // Navigation au clavier
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            if (currentIndex > 0) {
                moveToSlide(currentIndex - 1);
            }
        } else if (e.key === 'ArrowRight') {
            if (currentIndex < slides.length - 1) {
                moveToSlide(currentIndex + 1);
            }
        }
    });

    // Gestion du swipe sur mobile
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0 && currentIndex < slides.length - 1) {
                // Swipe gauche - slide suivante
                moveToSlide(currentIndex + 1);
            } else if (diff < 0 && currentIndex > 0) {
                // Swipe droite - slide précédente
                moveToSlide(currentIndex - 1);
            }
        }
    }

    // Défilement automatique (optionnel, commenté par défaut)
    /*
    let autoplayInterval;
    
    function startAutoplay() {
        autoplayInterval = setInterval(() => {
            if (currentIndex < slides.length - 1) {
                moveToSlide(currentIndex + 1);
            } else {
                moveToSlide(0);
            }
        }, 5000); // Change d'image toutes les 5 secondes
    }
    
    function stopAutoplay() {
        clearInterval(autoplayInterval);
    }
    
    // Démarrer l'autoplay
    startAutoplay();
    
    // Arrêter l'autoplay au survol
    track.addEventListener('mouseenter', stopAutoplay);
    track.addEventListener('mouseleave', startAutoplay);
    */

    // Initialisation
    moveToSlide(0);

    // Animation d'entrée de la page
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);

    // Gestion du redimensionnement
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            const newSlideWidth = slides[0].getBoundingClientRect().width;
            const moveAmount = -newSlideWidth * currentIndex;
            track.style.transition = 'none';
            track.style.transform = `translateX(${moveAmount}px)`;
            
            setTimeout(() => {
                track.style.transition = 'transform 0.6s cubic-bezier(0.645, 0.045, 0.355, 1)';
            }, 50);
        }, 250);
    });

    // Préchargement des images
    slides.forEach(slide => {
        const img = slide.querySelector('img');
        if (img) {
            const preloadImg = new Image();
            preloadImg.src = img.src;
        }
    });

    // Effet de zoom au survol des images
    slides.forEach(slide => {
        const img = slide.querySelector('img');
        
        img.addEventListener('mouseenter', function() {
            this.style.transition = 'transform 0.5s ease';
            this.style.transform = 'scale(1.05)';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    console.log('Galerie Rola Khayyat - Chargement terminé');
    console.log(`${slides.length} images dans le carrousel`);
});