let currentImageIndex = 0; // Índice de la imagen actual
let intervalId = setInterval(nextImage, 2000); // Cambia a la siguiente imagen cada 2 segundos

function nextImage() {
    const images = document.querySelectorAll('.imagen-inmueble img');
    const totalImages = images.length;
    currentImageIndex = (currentImageIndex + 1) % totalImages; // Circula al principio si alcanza el final
    updateImage();
    updateEnlargedImage();
}

function prevImage() {
    const images = document.querySelectorAll('.imagen-inmueble img');
    const totalImages = images.length;
    currentImageIndex = (currentImageIndex - 1 + totalImages) % totalImages; // Circula al final si alcanza el principio
    updateImage();
    updateEnlargedImage();
}

function updateImage() {
    const images = document.querySelectorAll('.imagen-inmueble img');
    images.forEach((img, index) => {
        if (index === currentImageIndex) {
            img.style.display = 'block';
        } else {
            img.style.display = 'none';
        }
    });
}

function updateEnlargedImage() {
    const overlayImage = document.querySelector('.image-overlay .enlarged');
    if (overlayImage) {
        const images = document.querySelectorAll('.imagen-inmueble img');
        const newImageSrc = images[currentImageIndex].src;
        overlayImage.src = newImageSrc;
    }
}

document.querySelectorAll('.imagen-inmueble img').forEach((img, index) => {
    img.addEventListener('click', () => {
        clearInterval(intervalId); // Detener el cambio automático
        currentImageIndex = index;
        updateImage();
        enlargeImage(img);
    });
});

function enlargeImage(img) {
    const overlay = document.createElement('div');
    overlay.className = 'image-overlay';
    document.body.appendChild(overlay);

    const enlargedImg = img.cloneNode(true);
    enlargedImg.className = 'enlarged';
    overlay.appendChild(enlargedImg);

    const closeBtn = document.createElement('div');
    closeBtn.className = 'close-btn';
    closeBtn.innerText = 'X';
    overlay.appendChild(closeBtn);
    
    closeBtn.addEventListener('click', () => {
        overlay.remove();
        intervalId = setInterval(nextImage, 2000); // Reiniciar el cambio automático
    });

    // Mover los botones de navegación para que estén paralelos a la imagen ampliada
    const prevBtn = document.createElement('div');
    prevBtn.className = 'boton-anterior enlarged';
    prevBtn.innerText = '<';
    overlay.appendChild(prevBtn);
    prevBtn.addEventListener('click', () => {
        prevImage();
        updateEnlargedImage();
    });

    const nextBtn = document.createElement('div');
    nextBtn.className = 'boton-siguiente enlarged';
    nextBtn.innerText = '>';
    overlay.appendChild(nextBtn);
    nextBtn.addEventListener('click', () => {
        nextImage();
        updateEnlargedImage();
    });
}
