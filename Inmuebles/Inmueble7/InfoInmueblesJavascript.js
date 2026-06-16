let currentImageIndex = 0; // Índice de la imagen actual

    function nextImage() {
        const images = document.querySelectorAll('.imagen-inmueble img');
        const totalImages = images.length;
        currentImageIndex = (currentImageIndex + 1) % totalImages; // Circula al principio si alcanza el final
        updateImage();
    }

    function prevImage() {
        const images = document.querySelectorAll('.imagen-inmueble img');
        const totalImages = images.length;
        currentImageIndex = (currentImageIndex - 1 + totalImages) % totalImages; // Circula al final si alcanza el principio
        updateImage();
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

    setInterval(nextImage, 2000); // Cambia a la siguiente imagen cada 5 segundos
