// Simple, reliable mosaic functionality for mobile
document.addEventListener('DOMContentLoaded', function() {
    console.log('Simple mosaic script loaded');
    const mosaicItems = document.querySelectorAll('.mosaic-item');
    
    if (mosaicItems.length === 0) return;
    
    // Disable hover effects completely on mobile
    function disableHoverOnMobile() {
        if (window.innerWidth <= 768) {
            document.body.classList.add('mobile-no-hover');
        } else {
            document.body.classList.remove('mobile-no-hover');
        }
    }
    
    // Run on load and resize
    disableHoverOnMobile();
    window.addEventListener('resize', disableHoverOnMobile);
    
    // Simple fullscreen functionality
    mosaicItems.forEach((item, index) => {
        // Only handle on mobile
        function handleTouch(e) {
            if (window.innerWidth > 768) return; // Desktop - do nothing
            
            e.preventDefault();
            e.stopPropagation();
            
            console.log('Mobile touch on mosaic item', index);
            
            // Remove any existing close buttons first
            const existingBtns = document.querySelectorAll('.simple-close-btn');
            existingBtns.forEach(btn => btn.remove());
            
            // Store scroll position
            const scrollPos = window.pageYOffset;
            
            // Hide all other overlays immediately
            mosaicItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('mobile-active');
                }
            });
            
            // Show this overlay immediately
            item.classList.add('mobile-active');
            
            // Create close button immediately (no delay)
            const closeBtn = document.createElement('div');
            closeBtn.className = 'simple-close-btn';
            closeBtn.innerHTML = '×';
            closeBtn.style.cssText = `
                position: fixed;
                top: 30px;
                right: 30px;
                width: 60px;
                height: 60px;
                background: rgba(255,255,255,0.9);
                color: #333;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 36px;
                font-weight: bold;
                cursor: pointer;
                z-index: 99999;
                user-select: none;
            `;
            
            document.body.appendChild(closeBtn);
            
            // Simple close function with better cleanup
            function closeOverlay() {
                console.log('Closing overlay');
                
                // Remove overlay
                item.classList.remove('mobile-active');
                
                // Remove ALL close buttons
                const allBtns = document.querySelectorAll('.simple-close-btn');
                allBtns.forEach(btn => btn.remove());
                
                // Restore scroll position
                setTimeout(() => {
                    window.scrollTo(0, scrollPos);
                }, 10);
            }
            
            closeBtn.onclick = closeOverlay;
            closeBtn.ontouchstart = function(e) {
                e.preventDefault();
                closeOverlay();
            };
        }
        
        // Add touch handlers
        item.addEventListener('touchstart', handleTouch);
        
        // Also handle clicks for testing
        item.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                handleTouch(e);
            }
        });
    });
});