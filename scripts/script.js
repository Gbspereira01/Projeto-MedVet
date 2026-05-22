/* Estrutura do carrosel de fotos do sobre */

function iniciarSlider(id, imagens, tempo = 5000) {

    let indice = 0;

    const img = document.getElementById(id);

    setInterval(() => {

        img.style.opacity = 0;

        setTimeout(() => {

            indice = (indice + 1) % imagens.length;

            img.src = imagens[indice];

            img.style.opacity = 1;

        }, 500);

    }, tempo);
}


// PRIMEIRO CARD
iniciarSlider("slider-1", [
    "./images/sobre001.jpg",
    "./images/sobre004.jpeg",
    "./images/sobre005.jpeg",
    "./images/sobre006.jpeg",
    "./images/sobre007.jpeg"    
]);


// SEGUNDO CARD
iniciarSlider("slider-2", [
    "./images/sobre002.jpg",
    "./images/sobre008.jpeg",
    "./images/sobre009.jpeg",
    "./images/sobre010.jpeg",
    "./images/sobre011.jpeg"
    
]);


// TERCEIRO CARD
iniciarSlider("slider-3", [
    "./images/sobre003.jpg",
    "./images/sobre012.jpeg",
    "./images/sobre013.jpeg",
    "./images/sobre014.jpeg",
    "./images/sobre015.jpeg"
]);