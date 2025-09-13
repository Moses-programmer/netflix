document.querySelectorAll('.carousel-wrapper').forEach(wrapper=>{
    const carousel=wrapper.querySelector('.carousel');
    const leftBtn=wrapper.querySelector('.arrow.left');
    const rightBtn=wrapper.querySelector('.arrow.right');

    leftBtn.addEventListener('click', () => {
        carousel.scrollBy({ left: -300, behavior: 'smooth'}); //scroll left
    });

    rightBtn.addEventListener('click', () => {
        carousel.scrollBy({ left:300, behavior: 'smooth'}); //scroll right
    });
});