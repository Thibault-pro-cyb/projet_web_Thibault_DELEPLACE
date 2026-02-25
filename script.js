// 1. Bouton "Ajouter au panier"
document.getElementById('addToCartBtn').addEventListener('click', function() {
    alert('Cyberpunk 2077 a été ajouté à votre panier (lol)');
});

// 2. Contrôles personnalisés pour la vidéo
const video = document.getElementById('presentationVideo');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');

playBtn.addEventListener('click', function() {
    video.play();
});

pauseBtn.addEventListener('click', function() {
    video.pause();
});