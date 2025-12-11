// History II - Scroll Animation JavaScript

// Intersection Observer for Timeline Sections
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.2
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all timeline sections
document.addEventListener('DOMContentLoaded', () => {
    const timelineSections = document.querySelectorAll('.timeline-section');
    timelineSections.forEach(section => {
        sectionObserver.observe(section);
    });
});

// Parallax Effect for Backgrounds
let ticking = false;

function updateParallax() {
    const scrolled = window.pageYOffset;
    
    // Hero background parallax
    const heroBackground = document.querySelector('.hero-background');
    if (heroBackground) {
        heroBackground.style.transform = `translateY(${scrolled * 0.4}px)`;
    }
    
    // Section backgrounds parallax - unique movement for each section
    const sectionBackgrounds = document.querySelectorAll('.section-background');
    sectionBackgrounds.forEach((bg, index) => {
        const section = bg.closest('.timeline-section');
        if (section) {
            const rect = section.getBoundingClientRect();
            const sectionTop = rect.top;
            const sectionHeight = rect.height;
            
            // Only apply parallax when section is in viewport
            if (sectionTop < window.innerHeight && sectionTop + sectionHeight > 0) {
                const scrollProgress = (sectionTop - window.innerHeight) * -1;
                
                // Different parallax effects for each section
                let transform = '';
                
                switch(index % 5) {
                    case 0: // First section - move down
                        const yPos1 = scrollProgress * 0.15;
                        transform = `translateY(${yPos1}px) scale(1.1)`;
                        break;
                    case 1: // Second section - move right and down
                        const yPos2 = scrollProgress * 0.12;
                        const xPos2 = scrollProgress * 0.08;
                        transform = `translate(${xPos2}px, ${yPos2}px) scale(1.1)`;
                        break;
                    case 2: // Third section - move left and down
                        const yPos3 = scrollProgress * 0.18;
                        const xPos3 = scrollProgress * -0.06;
                        transform = `translate(${xPos3}px, ${yPos3}px) scale(1.15)`;
                        break;
                    case 3: // Fourth section - move up (reverse)
                        const yPos4 = scrollProgress * -0.1;
                        transform = `translateY(${yPos4}px) scale(1.12)`;
                        break;
                    case 4: // Fifth section - move left
                        const yPos5 = scrollProgress * 0.2;
                        const xPos5 = scrollProgress * -0.1;
                        transform = `translate(${xPos5}px, ${yPos5}px) scale(1.08)`;
                        break;
                }
                
                bg.style.transform = transform;
            }
        }
    });
    
    ticking = false;
}

function requestParallaxUpdate() {
    if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
    }
}

// Smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll event listener
window.addEventListener('scroll', requestParallaxUpdate, { passive: true });

// Initial parallax update
updateParallax();

// Add loaded class to body for CSS transitions
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Console log for debugging
console.log('History II Timeline initialized');
