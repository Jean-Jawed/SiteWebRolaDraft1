// Script pour la page d'accueil
document.addEventListener('DOMContentLoaded', function() {
    const titleLink = document.querySelector('.title-link');
    const heroImage = document.querySelector('.hero-image');

    // Effet de parallaxe subtil sur le mouvement de la souris
    document.addEventListener('mousemove', function(e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        const moveX = (mouseX - 0.5) * 20;
        const moveY = (mouseY - 0.5) * 20;
        
        heroImage.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.1)`;
    });

    // Animation du titre au chargement
    const titleContainer = document.querySelector('.title-container');
    
    setTimeout(() => {
        titleContainer.style.opacity = '1';
    }, 100);

    // Effet de pulsation subtile sur le titre
    let pulseDirection = 1;
    let pulseValue = 1;

    setInterval(() => {
        pulseValue += 0.001 * pulseDirection;
        
        if (pulseValue >= 1.02) {
            pulseDirection = -1;
        } else if (pulseValue <= 1) {
            pulseDirection = 1;
        }
        
        titleContainer.style.transform = `scale(${pulseValue})`;
    }, 50);

    // Préchargement de la page galerie pour transition fluide
    const preloadLink = document.createElement('link');
    preloadLink.rel = 'prefetch';
    preloadLink.href = 'gallery.html';
    document.head.appendChild(preloadLink);

    // Ajout d'un effet de transition au clic
    titleLink.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Animation de fade out
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '0';
        
        // Redirection après l'animation
        setTimeout(() => {
            window.location.href = 'gallery.html';
        }, 500);
    });

    // Gestion du redimensionnement de la fenêtre
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            // Réinitialiser la position de l'image
            heroImage.style.transition = 'transform 0.3s ease';
            heroImage.style.transform = 'scale(1.1)';
            
            setTimeout(() => {
                heroImage.style.transition = 'transform 20s ease-out infinite alternate';
            }, 300);
        }, 250);
    });

    console.log('Page d\'accueil Rola Khayyat - Chargement terminé');
});