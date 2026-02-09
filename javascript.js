// JavaScript pour l'interactivité
document.addEventListener('DOMContentLoaded', function() {
    const showMessageBtn = document.getElementById('showMessageBtn');
    const messageBox = document.getElementById('messageBox');
    
    // Messages à afficher
    const messages = [
        "Je vise à développer des solutions d'IA qui répondent aux défis spécifiques de l'Afrique, en créant des modèles adaptés à nos contextes locaux.",
        "Mon objectif est de démocratiser l'accès à l'IA en Afrique, en formant une nouvelle génération de développeurs Data IA et en créant des outils accessibles.",
        "Je crois en une IA éthique et responsable, qui respecte la vie privée et favorise l'inclusion numérique pour tous les africains.",
        "À travers mes projets, je souhaite montrer que l'Afrique peut être un acteur majeur dans la révolution de l'intelligence artificielle."
    ];
    
    let messageIndex = 0;
    
    // Fonction pour afficher un message
    function showMessage() {
        // Effet de disparition
        messageBox.classList.add('hidden');
        
        // Après l'effet de disparition, changer le message et réafficher
        setTimeout(() => {
            messageBox.textContent = messages[messageIndex];
            messageBox.classList.remove('hidden');
            
            // Passer au message suivant
            messageIndex = (messageIndex + 1) % messages.length;
        }, 300);
    }
    
    // Événement au clic sur le bouton
    showMessageBtn.addEventListener('click', showMessage);
    
    // Effet de survol sur les cartes de passion
    const passionCards = document.querySelectorAll('.passion-card');
    passionCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.borderTopColor = '#7b1fa2';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.borderTopColor = '#e1bee7';
        });
    });
    
    // Animation douce au défilement
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observer les sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });
});