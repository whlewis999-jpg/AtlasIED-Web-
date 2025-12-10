// ============================================
// PARALLAX CAROUSEL EFFECTS
// ============================================

class ParallaxCarousel {
  constructor() {
    this.carousel = document.querySelector('.parallax-carousel-container');
    this.slides = document.querySelectorAll('.parallax-slide');
    this.dots = document.querySelectorAll('.dot');
    this.prevButton = document.querySelector('.prev-arrow');
    this.nextButton = document.querySelector('.next-arrow');
    this.progressBar = document.querySelector('.scroll-progress::after');
    
    this.currentSlide = 0;
    this.slideCount = this.slides.length;
    this.isAnimating = false;
    this.autoPlayInterval = null;
    this.autoPlayDelay = 6000; // 6 seconds
    
    this.init();
  }

  init() {
    if (!this.carousel || this.slides.length === 0) return;
    
    // Set up background images
    this.setBackgroundImages();
    
    // Bind events
    this.bindEvents();
    
    // Initialize first slide
    this.updateSlide(0, false);
    
    // Start auto-play
    this.startAutoPlay();
    
    // Add scroll-based parallax effects
    this.bindScrollEffects();
  }

  setBackgroundImages() {
    this.slides.forEach(slide => {
      const bg = slide.querySelector('.parallax-background');
      const bgImage = slide.getAttribute('data-bg');
      if (bg && bgImage) {
        bg.style.backgroundImage = `url(${bgImage})`;
      }
    });
  }

  bindEvents() {
    // Navigation arrows
    this.prevButton?.addEventListener('click', () => this.previousSlide());
    this.nextButton?.addEventListener('click', () => this.nextSlide());
    
    // Navigation dots
    this.dots.forEach((dot, index) => {
      dot.addEventListener('click', () => this.goToSlide(index));
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') this.previousSlide();
      if (e.key === 'ArrowRight') this.nextSlide();
    });
    
    // Touch/swipe support
    this.addTouchSupport();
    
    // Pause auto-play on hover
    this.carousel.addEventListener('mouseenter', () => this.pauseAutoPlay());
    this.carousel.addEventListener('mouseleave', () => this.startAutoPlay());
    
    // Intersection Observer for performance
    this.addIntersectionObserver();
  }

  addTouchSupport() {
    let startX = 0;
    let endX = 0;
    
    this.carousel.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    }, { passive: true });
    
    this.carousel.addEventListener('touchend', (e) => {
      endX = e.changedTouches[0].clientX;
      const diff = startX - endX;
      
      if (Math.abs(diff) > 50) { // Minimum swipe distance
        if (diff > 0) {
          this.nextSlide();
        } else {
          this.previousSlide();
        }
      }
    }, { passive: true });
  }

  addIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.startAutoPlay();
        } else {
          this.pauseAutoPlay();
        }
      });
    }, { threshold: 0.5 });
    
    observer.observe(this.carousel);
  }

  bindScrollEffects() {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          this.updateParallaxEffects();
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
  }

  updateParallaxEffects() {
    const rect = this.carousel.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    
    // Check if carousel is in viewport
    if (rect.bottom >= 0 && rect.top <= windowHeight) {
      const scrollProgress = Math.max(0, Math.min(1, 
        (windowHeight - rect.top) / (windowHeight + rect.height)
      ));
      
      // Apply parallax to current slide background
      const currentSlideElement = this.slides[this.currentSlide];
      const background = currentSlideElement?.querySelector('.parallax-background');
      
      if (background) {
        const parallaxOffset = scrollProgress * 30; // Subtle parallax movement
        background.style.transform = `translateY(${parallaxOffset}px) scale(1.1)`;
      }
    }
  }

  nextSlide() {
    if (this.isAnimating) return;
    const nextIndex = (this.currentSlide + 1) % this.slideCount;
    this.updateSlide(nextIndex);
  }

  previousSlide() {
    if (this.isAnimating) return;
    const prevIndex = (this.currentSlide - 1 + this.slideCount) % this.slideCount;
    this.updateSlide(prevIndex);
  }

  goToSlide(index) {
    if (this.isAnimating || index === this.currentSlide) return;
    this.updateSlide(index);
  }

  updateSlide(newIndex, animate = true) {
    if (this.isAnimating && animate) return;
    
    this.isAnimating = true;
    const oldIndex = this.currentSlide;
    this.currentSlide = newIndex;
    
    // Update slides
    this.slides.forEach((slide, index) => {
      slide.classList.remove('active', 'prev');
      
      if (index === newIndex) {
        slide.classList.add('active');
      } else if (index === oldIndex && animate) {
        slide.classList.add('prev');
      }
    });
    
    // Update dots
    this.dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === newIndex);
    });
    
    // Update progress bar
    this.updateProgressBar();
    
    // Reset animation flag after transition
    if (animate) {
      setTimeout(() => {
        this.isAnimating = false;
      }, 800);
    } else {
      this.isAnimating = false;
    }
    
    // Restart auto-play
    this.restartAutoPlay();
  }

  updateProgressBar() {
    const progress = ((this.currentSlide + 1) / this.slideCount) * 100;
    const progressElement = document.querySelector('.scroll-progress');
    if (progressElement) {
      progressElement.style.setProperty('--progress', `${progress}%`);
    }
  }

  startAutoPlay() {
    this.pauseAutoPlay();
    this.autoPlayInterval = setInterval(() => {
      this.nextSlide();
    }, this.autoPlayDelay);
  }

  pauseAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
      this.autoPlayInterval = null;
    }
  }

  restartAutoPlay() {
    this.startAutoPlay();
  }

  // Public methods for external control
  destroy() {
    this.pauseAutoPlay();
    // Remove event listeners if needed
  }

  getCurrentSlide() {
    return this.currentSlide;
  }

  getTotalSlides() {
    return this.slideCount;
  }
}

// Enhanced scroll animations for the section
class ParallaxSectionAnimations {
  constructor() {
    this.section = document.querySelector('.parallax-section');
    this.title = document.querySelector('.parallax-main-title');
    this.init();
  }

  init() {
    if (!this.section) return;
    
    this.addIntersectionObserver();
  }

  addIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateTitle();
        }
      });
    }, { 
      threshold: 0.3,
      rootMargin: '-50px 0px'
    });
    
    observer.observe(this.section);
  }

  animateTitle() {
    if (this.title) {
      this.title.style.transform = 'translateY(0)';
      this.title.style.opacity = '1';
    }
  }
}

// Smooth scroll enhancement for the carousel
class CarouselSmoothScroll {
  constructor() {
    this.init();
  }

  init() {
    // Add smooth scrolling to section
    const parallaxSection = document.querySelector('.parallax-section');
    if (parallaxSection) {
      // Smooth scroll into view when navigating to section
      this.addSmoothScrolling();
    }
  }

  addSmoothScrolling() {
    // Add any navigation links that should scroll to this section
    const navLinks = document.querySelectorAll('a[href*="parallax"], a[href*="drives"]');
    
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const section = document.querySelector('.parallax-section');
        if (section) {
          section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Check if parallax carousel elements exist
  if (document.querySelector('.parallax-carousel-container')) {
    const parallaxCarousel = new ParallaxCarousel();
    const sectionAnimations = new ParallaxSectionAnimations();
    const smoothScroll = new CarouselSmoothScroll();
    
    // Make carousel globally accessible for debugging
    window.parallaxCarousel = parallaxCarousel;
    
    // Handle page visibility for performance
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        parallaxCarousel.pauseAutoPlay();
      } else {
        parallaxCarousel.startAutoPlay();
      }
    });
  }
});

// Export for potential external use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { 
    ParallaxCarousel, 
    ParallaxSectionAnimations, 
    CarouselSmoothScroll 
  };
}