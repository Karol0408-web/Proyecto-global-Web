const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

const slider = document.querySelector('.slider');
const sliderList = slider.querySelector('.list');
const thumbnail = document.querySelector('.thumbnail');
const thumbnailItems = thumbnail.querySelectorAll('.item');

// Asegúrate de que haya al menos un elemento en thumbnailItems
if (thumbnailItems.length > 0) {
    thumbnail.appendChild(thumbnailItems[0]);
}

// Function for next button 
nextBtn.onclick = function() {
    moveSlider('next');
}

// Function for prev button 
prevBtn.onclick = function() {
    moveSlider('prev');
}

function moveSlider(direction) {
    const sliderItems = sliderList.querySelectorAll('.item');
    const thumbnailItems = thumbnail.querySelectorAll('.item');

    if (sliderItems.length === 0 || thumbnailItems.length === 0) return; // Control de límites

    if (direction === 'next') {
        sliderList.appendChild(sliderItems[0]);
        thumbnail.appendChild(thumbnailItems[0]);
        slider.classList.add('next');
    } else {
        sliderList.prepend(sliderItems[sliderItems.length - 1]);
        thumbnail.prepend(thumbnailItems[thumbnailItems.length - 1]);
        slider.classList.add('prev');
    }

    slider.addEventListener('animationend', function() {
        if (direction === 'next') {
            slider.classList.remove('next');
        } else {
            slider.classList.remove('prev');
        }
    }, { once: true }); // Remove the event listener after it's triggered once
}
