const images = document.querySelectorAll('.image');
const texts = document.querySelectorAll('.text');

images.forEach((image, index) => {
    image.addEventListener('click', () => {
        // Κρύβουμε όλα τα κείμενα
        texts.forEach(text => text.style.display = 'none');
        
        // Εμφανίζουμε το κείμενο που αντιστοιχεί στην εικόνα
        texts[index].style.display = 'block';
    });
});



