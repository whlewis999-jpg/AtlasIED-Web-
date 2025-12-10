// ============================================
// SIMPLE CSS PARALLAX EFFECTS
// ============================================

class SimpleCSSParallax {
  constructor() {
    this.container = document.querySelector('.css-parallax-container');
    this.backgrounds = document.querySelectorAll('.parallax-bg');
    this.init();
  }

  init() {
    if (!this.container || this.backgrounds.length === 0) return;
    
    // Add scroll event listener
    this.bindEvents();
    
    // Initial update
    this.updateParallax();
  }

  bindEvents() {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          this.updateParallax();
          ticking = false;
        });
        ticking = true;
      }
    };

    // Listen to window scroll, not container scroll
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', () => this.updateParallax());
  }

  updateParallax() {
    const rect = this.container.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    
    // Check if container is in viewport
    const isInViewport = rect.bottom >= 0 && rect.top <= windowHeight;
    
    if (isInViewport) {
      // Calculate how much the container has scrolled into view
      const containerCenter = rect.top + rect.height / 2;
      const viewportCenter = windowHeight / 2;
      const distanceFromCenter = containerCenter - viewportCenter;
      
      // Apply different parallax speeds to each background
      this.backgrounds.forEach((bg, index) => {
        let speed;
        switch(index) {
          case 0: speed = 0.2; break;  // Slowest
          case 1: speed = 0.5; break;  // Medium
          case 2: speed = 0.8; break;  // Fastest
          default: speed = 0.3;
        }
        
        const offset = distanceFromCenter * speed;
        bg.style.transform = `translate3d(0, ${offset}px, 0)`;
      });
    }
  }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Check if simple parallax elements exist
  if (document.querySelector('.css-parallax-container')) {
    const simpleCSSParallax = new SimpleCSSParallax();
    
    // Make globally accessible for debugging
    window.simpleCSSParallax = simpleCSSParallax;
    
    console.log('Simple parallax initialized');
  }
});

// Export for potential external use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SimpleCSSParallax };
}