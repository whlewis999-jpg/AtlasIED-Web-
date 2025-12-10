document.addEventListener('DOMContentLoaded', function () {
    function initCarousel(wrapperId, trackClass, infinite = true) {
        const wrapper = document.getElementById(wrapperId);
        if (!wrapper) return;
        const track = wrapper.querySelector(trackClass);
        const prevBtn = wrapper.querySelector('.carousel-button.prev');
        const nextBtn = wrapper.querySelector('.carousel-button.next');
        let originalCards = Array.from(track.children).filter(card => !card.classList.contains('clone'));
        let cardsToShow = window.innerWidth <= 650 ? 1 : 3;
        let cardWidth = originalCards[0].offsetWidth + parseFloat(getComputedStyle(originalCards[0]).marginLeft) + parseFloat(getComputedStyle(originalCards[0]).marginRight);
        let currentIndex = infinite ? cardsToShow : 0;

        function setup() {
            // Remove all clones
            Array.from(track.querySelectorAll('.clone')).forEach(clone => clone.remove());
            originalCards = Array.from(track.children).filter(card => !card.classList.contains('clone'));
            cardsToShow = window.innerWidth <= 650 ? 1 : 3;
            if (infinite) {
                // Add clones for infinite scroll
                for (let i = 0; i < cardsToShow; i++) {
                    const firstClone = originalCards[i].cloneNode(true);
                    firstClone.classList.add('clone');
                    track.appendChild(firstClone);
                    const lastClone = originalCards[originalCards.length - 1 - i].cloneNode(true);
                    lastClone.classList.add('clone');
                    track.prepend(lastClone);
                }
                cardWidth = originalCards[0].offsetWidth + parseFloat(getComputedStyle(originalCards[0]).marginLeft) + parseFloat(getComputedStyle(originalCards[0]).marginRight);
                currentIndex = cardsToShow;
                track.style.transition = 'none';
                track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
            } else {
                cardWidth = originalCards[0].offsetWidth + parseFloat(getComputedStyle(originalCards[0]).marginLeft) + parseFloat(getComputedStyle(originalCards[0]).marginRight);
                currentIndex = 0;
                track.style.transition = 'none';
                track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
            }
        }

        function moveToNext() {
            currentIndex++;
            track.style.transition = 'transform 0.5s ease-in-out';
            track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
        }

        function moveToPrev() {
            currentIndex--;
            track.style.transition = 'transform 0.5s ease-in-out';
            track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
        }

        track.addEventListener('transitionend', () => {
            if (infinite) {
                // Forward: If we've moved past the last real card, jump to the first real card
                if (currentIndex >= originalCards.length + cardsToShow) {
                    track.style.transition = 'none';
                    currentIndex = cardsToShow;
                    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
                }
                // Backward: If we've moved before the first real card, jump to the last real card
                if (currentIndex < cardsToShow) {
                    track.style.transition = 'none';
                    currentIndex = originalCards.length + cardsToShow - 1;
                    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
                }
            }
        });

        nextBtn.addEventListener('click', moveToNext);
        prevBtn.addEventListener('click', moveToPrev);
        window.addEventListener('resize', setup);
        setup();
    }

    // Apply robust infinite scroll to all carousels
    initCarousel('testimonial-carousel-wrapper', '.testimonial-track');
    initCarousel('team-carousel-wrapper', '.carousel-track');
    initCarousel('solutions-carousel-wrapper', '.carousel-track');
    initCarousel('testimonials-carousel-wrapper', '.carousel-track');

    // Debug: Log if buttons are found
    const solutionsWrapper = document.getElementById('solutions-carousel-wrapper');
    if (solutionsWrapper) {
        console.log('Solutions wrapper found');
        console.log('Prev button:', solutionsWrapper.querySelector('.carousel-button.prev'));
        console.log('Next button:', solutionsWrapper.querySelector('.carousel-button.next'));
    } else {
        console.log('Solutions wrapper NOT found');
    }
});
