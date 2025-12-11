/**
 * Before/After Image Slider
 * Interactive slider for comparing before and after images
 */

document.addEventListener('DOMContentLoaded', function() {
    const slider = document.getElementById('beforeAfterSlider');
    const handle = document.getElementById('sliderHandle');
    
    if (!slider || !handle) return;
    
    const afterContainer = slider.querySelector('.after-container');
    let isActive = false;
    let currentX = 0;
    
    // Initialize slider
    function init() {
        // Set initial position to center
        updateSlider(0.5);
    }
    
    // Update slider position
    function updateSlider(percentage) {
        // Clamp percentage between 0 and 1
        percentage = Math.max(0, Math.min(1, percentage));
        
        // Update handle position
        handle.style.left = (percentage * 100) + '%';
        
        // Update after image clip-path
        const clipValue = (1 - percentage) * 100;
        afterContainer.style.clipPath = `inset(0 ${clipValue}% 0 0)`;
    }
    
    // Get mouse/touch position relative to slider
    function getPositionFromEvent(e) {
        const rect = slider.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        return (clientX - rect.left) / rect.width;
    }
    
    // Mouse Events
    handle.addEventListener('mousedown', function(e) {
        e.preventDefault();
        isActive = true;
        document.body.style.cursor = 'ew-resize';
    });
    
    slider.addEventListener('mousedown', function(e) {
        e.preventDefault();
        isActive = true;
        document.body.style.cursor = 'ew-resize';
        const position = getPositionFromEvent(e);
        updateSlider(position);
    });
    
    document.addEventListener('mousemove', function(e) {
        if (!isActive) return;
        e.preventDefault();
        const position = getPositionFromEvent(e);
        updateSlider(position);
    });
    
    document.addEventListener('mouseup', function() {
        isActive = false;
        document.body.style.cursor = '';
    });
    
    // Touch Events for Mobile
    handle.addEventListener('touchstart', function(e) {
        e.preventDefault();
        isActive = true;
    });
    
    slider.addEventListener('touchstart', function(e) {
        e.preventDefault();
        isActive = true;
        const position = getPositionFromEvent(e);
        updateSlider(position);
    });
    
    document.addEventListener('touchmove', function(e) {
        if (!isActive) return;
        e.preventDefault();
        const position = getPositionFromEvent(e);
        updateSlider(position);
    });
    
    document.addEventListener('touchend', function() {
        isActive = false;
    });
    
    // Keyboard accessibility
    slider.setAttribute('tabindex', '0');
    slider.addEventListener('keydown', function(e) {
        let currentPosition = parseFloat(handle.style.left) / 100 || 0.5;
        
        switch(e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                updateSlider(Math.max(0, currentPosition - 0.05));
                break;
            case 'ArrowRight':
                e.preventDefault();
                updateSlider(Math.min(1, currentPosition + 0.05));
                break;
            case 'Home':
                e.preventDefault();
                updateSlider(0);
                break;
            case 'End':
                e.preventDefault();
                updateSlider(1);
                break;
        }
    });
    
    // Initialize the slider
    init();
    
    // Handle window resize
    window.addEventListener('resize', function() {
        // Re-apply current position after resize
        const currentPosition = parseFloat(handle.style.left) / 100 || 0.5;
        updateSlider(currentPosition);
    });
});