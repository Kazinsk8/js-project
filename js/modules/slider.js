function slider({container, slide, nextArrow, prevArrow, totalCounter, currentCounter,wrapper, field}){

    const slides = document.querySelectorAll(slide),
        slider = document.querySelector(container),
        prev = document.querySelector(prevArrow),
        next = document.querySelector(nextArrow),
        total = document.querySelector(totalCounter),
        current = document.querySelector(currentCounter),
        slidesWrapper = document.querySelector(wrapper),
        width = window.getComputedStyle(slidesWrapper).width,
        slidesField = document.querySelector(field);

    function carouselIndication(dots){
        dots.forEach(dot => dot.style.opacity = '.5');
        dots[slideIndex - 1].style.opacity = 1;
    }
    function currentSlideIndex(current){
        current.textContent = slideIndex < 10 ? `0${slideIndex}` : slideIndex;
    }
    function deleteNotDigits(str){
        return +str.replace(/\D/g, '');
    }

    slider.style.position = 'relative';

    const indicators = document.createElement('ol');
    const dots = [];
    indicators.classList.add('carousel-indicators');

    slider.append(indicators);

    for(let i = 0; i < slides.length; i++){
        const dot = document.createElement('li');
        dot.classList.add('dot');
        dot.setAttribute('data-slide-to', i + 1);
        indicators.append(dot);

        dots.push(dot);
        if(i == 0){
            dot.style.opacity = 1;
        }
    }
    
    let slideIndex = 1,
        offset = 0;
    
    if(slides.length < 10){
        total.textContent = `0${slides.length}`;
        current.textContent = `0${slideIndex}`; 
    }else{
        total.textContent = slides.length;
        current.textContent = slideIndex;
    }

    slidesField.style.width = 100 * slides.length +'%';
    slidesField.style.display = 'flex';
    slidesField.style.transition = 'all 0.5s';
    slidesWrapper.style.overflow = 'hidden';

    slides.forEach(slide =>{
        slide.style.width = width;
    });

    next.addEventListener('click', () =>{
        if(offset == deleteNotDigits(width) * (slides.length - 1)){
            offset = 0;
        }else{
            offset += deleteNotDigits(width);
        }
        slidesField.style.transform = `translateX(-${offset}px)`;

        if(slideIndex == slides.length){
            slideIndex = 1;
        }else{
            slideIndex += 1;
        }

        currentSlideIndex(current);
        //carousel indicators
        carouselIndication(dots);
        
    })

    prev.addEventListener('click', () =>{
        if(offset == 0){
            offset = deleteNotDigits(width) * (slides.length - 1);
        }else{
            offset -= deleteNotDigits(width);
        }
        slidesField.style.transform = `translateX(-${offset}px)`;

        if(slideIndex == 1){
            slideIndex = slides.length;
        }else{
            slideIndex -= 1;
        }

        currentSlideIndex(current);
        //carousel indicators
        carouselIndication(dots)
    })
     
    dots.forEach(dot =>{
        dot.addEventListener('click', (e) => {
            const slideTo = +e.target.getAttribute('data-slide-to');
            
            slideIndex = slideTo;
            offset = deleteNotDigits(width) * (slideTo - 1);
            slidesField.style.transform = `translateX(-${offset}px)`;

            currentSlideIndex(current);
            carouselIndication(dots);

        })
    })
}
export default slider;