// Mobile touch support for mosaic gallery
document.addEventListener('DOMContentLoaded', function() {
    const mosaicItems = document.querySelectorAll('.mosaic-item');
    
    // Add close button to each overlay for mobile full-screen mode
    mosaicItems.forEach(item => {
        const overlay = item.querySelector('.mosaic-overlay');
        if (overlay) {
            // Create close button
            const closeButton = document.createElement('button');
            closeButton.innerHTML = '&times;';
            closeButton.className = 'mobile-overlay-close';
            closeButton.style.cssText = `
                position: absolute;
                top: 20px;
                right: 20px;
                background: rgba(255, 255, 255, 0.2);
                border: 2px solid white;
                color: white;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                font-size: 24px;
                font-weight: bold;
                cursor: pointer;
                display: none;
                z-index: 1001;
                line-height: 1;
                padding: 0;
            `;
            
            // Add close button handlers with proper mobile support
            let closeButtonTouched = false;
            
            closeButton.addEventListener('touchstart', function(e) {
                e.stopPropagation();
                e.preventDefault();
                closeButtonTouched = true;
            });
            
            closeButton.addEventListener('touchend', function(e) {
                e.stopPropagation();
                e.preventDefault();
                if (closeButtonTouched) {
                    item.classList.remove('active');
                    document.body.style.overflow = '';
                    closeButtonTouched = false;
                }
            });
            
            closeButton.addEventListener('click', function(e) {
                e.stopPropagation();
                e.preventDefault();
                // Only handle click if it wasn't a touch event
                if (!closeButtonTouched) {
                    item.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
            
            overlay.appendChild(closeButton);
            
            // Prevent overlay content from closing when touched
            overlay.addEventListener('touchstart', function(e) {
                e.stopPropagation();
                e.preventDefault();
            });
            
            // Also handle touchend and click on overlay
            overlay.addEventListener('touchend', function(e) {
                e.stopPropagation();
                e.preventDefault();
            });
            
            overlay.addEventListener('click', function(e) {
                e.stopPropagation();
                e.preventDefault();
            });
            
            // Handle overlay content specifically
            const overlayContent = overlay.querySelector('.overlay-content');
            if (overlayContent) {
                overlayContent.addEventListener('touchstart', function(e) {
                    e.stopPropagation();
                });
                overlayContent.addEventListener('touchend', function(e) {
                    e.stopPropagation();
                });
                overlayContent.addEventListener('click', function(e) {
                    e.stopPropagation();
                });
            }
        }
    });
    
    mosaicItems.forEach(item => {
        // Track touch state
        let isActive = false;
        let touchStartTime = 0;
        
        // Touch start - activate the overlay
        item.addEventListener('touchstart', function(e) {
            // Skip if touch started on overlay when it's already active
            if (item.classList.contains('active') && e.target.closest('.mosaic-overlay')) {
                return;
            }
            
            touchStartTime = Date.now();
            // Check if we're on mobile (screen width)
            const isMobile = window.innerWidth <= 480;
            
            // Prevent event bubbling
            e.stopPropagation();
            
            // Remove active class from all other items
            mosaicItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle active state on this item
            isActive = !item.classList.contains('active');
            item.classList.toggle('active');
            
            // If mobile and now active, prevent body scroll
            if (isMobile && item.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else if (!item.classList.contains('active')) {
                document.body.style.overflow = '';
            }
            
            // Prevent default to avoid triggering hover on some devices
            e.preventDefault();
        });
        
        // Add touchend handler to prevent immediate closing
        item.addEventListener('touchend', function(e) {
            const touchDuration = Date.now() - touchStartTime;
            
            // Only process if touch was quick (not a scroll)
            if (touchDuration < 300) {
                e.stopPropagation();
                e.preventDefault();
            }
        });
        
        // Click event for desktop and as fallback
        item.addEventListener('click', function(e) {
            // Only handle if not a touch device or if touch events failed
            if (!('ontouchstart' in window) || e.detail === 0) {
                e.stopPropagation();
                mosaicItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                item.classList.toggle('active');
            }
        });
        
        // Make items focusable for accessibility
        item.setAttribute('tabindex', '0');
        
        // Keyboard support
        item.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                mosaicItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                item.classList.toggle('active');
                e.preventDefault();
            }
        });
    });
    
    // Close all overlays when touching outside
    document.addEventListener('touchstart', function(e) {
        // Only close if touch is outside mosaic items AND outside any active overlay
        if (!e.target.closest('.mosaic-item') && !e.target.closest('.mosaic-overlay')) {
            const hasActiveItems = Array.from(mosaicItems).some(item => item.classList.contains('active'));
            if (hasActiveItems) {
                mosaicItems.forEach(item => {
                    item.classList.remove('active');
                });
                // Restore body scroll when closing
                document.body.style.overflow = '';
            }
        }
    });
    
    // Close all overlays when clicking outside (desktop)
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.mosaic-item') && !('ontouchstart' in window)) {
            mosaicItems.forEach(item => {
                item.classList.remove('active');
            });
        }
    });
});