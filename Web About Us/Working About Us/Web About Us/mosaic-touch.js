// Simple mobile mosaic functionality - focused on working reliably
document.addEventListener('DOMContentLoaded', function() {
    console.log('Simple mosaic script loaded');
    const mosaicItems = document.querySelectorAll('.mosaic-item');
    
    // Prevent overlay content from closing when touched (but no close button creation here)
    mosaicItems.forEach(item => {
        const overlay = item.querySelector('.mosaic-overlay');
        if (overlay) {
            console.log('🎯 Setting up overlay touch prevention for mosaic item');
            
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
    
    // Add test event listener to each mosaic item AND its overlay
    mosaicItems.forEach((item, index) => {
        console.log(`🎯 Setting up mosaic item ${index}`);
        
        const overlay = item.querySelector('.mosaic-overlay');
        const image = item.querySelector('.mosaic-image');
        
        // Test listeners for item container
        item.addEventListener('touchstart', function() {
            console.log(`🎯 TOUCH DETECTED on item container ${index}!`);
        });
        
        // Test listeners for overlay (blue area)
        if (overlay) {
            overlay.addEventListener('touchstart', function(e) {
                console.log(`🎯 TOUCH DETECTED on OVERLAY ${index}!`);
                e.stopPropagation();
            });
            
            overlay.addEventListener('click', function(e) {
                console.log(`🎯 CLICK DETECTED on OVERLAY ${index}!`);
                e.stopPropagation();
            });
        }
        
        // Test listeners for image
        if (image) {
            image.addEventListener('touchstart', function() {
                console.log(`🎯 TOUCH DETECTED on IMAGE ${index}!`);
            });
        }
    });

    mosaicItems.forEach(item => {
        // Track touch state
        let isActive = false;
        let touchStartTime = 0;
        let storedScrollPosition = 0;
        
        // Define close function that can be used anywhere
        function closeOverlay() {
            console.log('🎯 Close button activated - resetting overlay');
            console.log('🎯 Restoring scroll position to:', storedScrollPosition);
            
            // Remove ALL close buttons from document
            const allCloseBtns = document.querySelectorAll('.mobile-overlay-close-new, .mobile-overlay-close');
            allCloseBtns.forEach(btn => {
                btn.remove();
                console.log('🎯 Close button removed');
            });
            
            // Remove active class
            item.classList.remove('active');
            
            // Reset overlay styles completely first
            const overlay = item.querySelector('.mosaic-overlay');
            if (overlay) {
                overlay.style.cssText = '';
                console.log('🎯 Overlay styles reset');
                
                // COMPLETELY DISABLE overlay on mobile after closing
                if (window.innerWidth <= 768) {
                    console.log('🎯 Mobile detected - completely disabling overlay');
                    overlay.style.cssText = 'display: none !important; opacity: 0 !important; visibility: hidden !important; transform: translateY(100%) !important; pointer-events: none !important;';
                    
                    // Also disable on the item itself
                    item.style.pointerEvents = 'auto';
                    item.classList.add('mobile-disabled-hover');
                    
                    // Reset after delay
                    setTimeout(() => {
                        if (!item.classList.contains('active')) {
                            overlay.style.cssText = '';
                            item.classList.remove('mobile-disabled-hover');
                        }
                    }, 1000);
                }
            }
            
            // Also remove any hover/focus states from the item itself
            item.blur();
            if (document.activeElement === item) {
                document.activeElement.blur();
            }
            
            // Prevent any scroll change - don't restore, just don't let it change
            console.log('🎯 Preventing scroll change during close');
            
            // Store current position
            const scrollY = window.pageYOffset;
            
            // Keep body overflow as is momentarily
            const originalOverflow = document.body.style.overflow;
            
            // Reset styles immediately
            document.body.style.overflow = originalOverflow === 'hidden' ? '' : originalOverflow;
            
            // Don't try to change scroll position at all - just let it stay where it is
            console.log('🎯 Maintaining current scroll position:', scrollY);
        }
        
        // Function to handle mosaic activation
        function activateMosaicItem(e) {
            touchStartTime = Date.now();
            // Check if we're on mobile (screen width) - match CSS breakpoint
            const isMobile = window.innerWidth <= 768;
            
            // Prevent event bubbling
            e.stopPropagation();
            e.preventDefault();
            
            // On mobile, always activate fullscreen (don't toggle)
            if (isMobile) {
                console.log('🎯 Mobile detected - forcing fullscreen activation');
                
                // Remove active class from all other items
                mosaicItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                        // Reset other overlays
                        const otherOverlay = otherItem.querySelector('.mosaic-overlay');
                        if (otherOverlay) {
                            otherOverlay.style.cssText = '';
                        }
                    }
                });
                
                // Always activate this item (no toggle on mobile)
                item.classList.add('active');
                isActive = true;
            } else {
                // Desktop behavior - keep toggle
                mosaicItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle active state on this item
                isActive = !item.classList.contains('active');
                item.classList.toggle('active');
            }
            
            // If mobile and now active, prevent body scroll and force overlay styling
            if (isMobile && item.classList.contains('active')) {
                // Store current scroll position before hiding overflow
                storedScrollPosition = window.scrollY;
                console.log('🎯 Storing scroll position:', storedScrollPosition);
                
                document.body.style.overflow = 'hidden';
                console.log('Mobile mode activated, looking for overlay...');
                
                // Force overlay styling with JavaScript as backup
                const overlay = item.querySelector('.mosaic-overlay');
                console.log('Found overlay:', overlay);
                
                if (overlay) {
                    // Apply styles one by one for better debugging
                    overlay.style.position = 'fixed';
                    overlay.style.top = '0';
                    overlay.style.left = '0';
                    overlay.style.right = '0';
                    overlay.style.bottom = '0';
                    overlay.style.width = '100vw';
                    overlay.style.height = '100vh';
                    overlay.style.zIndex = '9999';
                    overlay.style.background = 'rgba(0, 102, 204, 0.95)';
                    overlay.style.display = 'flex';
                    overlay.style.flexDirection = 'column';
                    overlay.style.justifyContent = 'center';
                    overlay.style.alignItems = 'center';
                    overlay.style.padding = '60px 30px';
                    overlay.style.margin = '0';
                    overlay.style.opacity = '1';
                    overlay.style.visibility = 'visible';
                    overlay.style.transform = 'none';
                    
                    console.log('Overlay styles applied');
                    
                    // Create close button AFTER overlay is active and visible
                    setTimeout(() => {
                        console.log('🎯 Creating close button after overlay is visible');
                        
                        // Remove any existing close buttons
                        const existingBtns = document.querySelectorAll('.mobile-overlay-close-new');
                        existingBtns.forEach(btn => btn.remove());
                        
                        // Only create if overlay is still active
                        if (item.classList.contains('active')) {
                            const closeBtn = document.createElement('div');
                            closeBtn.innerHTML = '×';
                            closeBtn.className = 'mobile-overlay-close-new';
                            closeBtn.style.cssText = `
                                position: fixed !important;
                                top: 30px !important;
                                right: 30px !important;
                                background: rgba(255, 255, 255, 0.9) !important;
                                border: 3px solid white !important;
                                color: #333 !important;
                                width: 60px !important;
                                height: 60px !important;
                                border-radius: 50% !important;
                                font-size: 36px !important;
                                font-weight: bold !important;
                                cursor: pointer !important;
                                display: flex !important;
                                align-items: center !important;
                                justify-content: center !important;
                                z-index: 99999 !important;
                                line-height: 1 !important;
                                user-select: none !important;
                                -webkit-tap-highlight-color: transparent !important;
                            `;
                            
                            document.body.appendChild(closeBtn);
                            
                            // More aggressive event prevention
                            function handleCloseClick(e) {
                                console.log('🎯 Close button activated - preventing all defaults');
                                if (e) {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    e.stopImmediatePropagation();
                                }
                                
                                // Store scroll position again just before closing
                                const currentScroll = window.scrollY;
                                console.log('🎯 Current scroll before close:', currentScroll);
                                
                                closeOverlay();
                                
                                // Force scroll position immediately after close
                                setTimeout(() => {
                                    window.scrollTo(0, currentScroll);
                                    document.documentElement.scrollTop = currentScroll;
                                    console.log('🎯 Forced scroll to:', currentScroll);
                                }, 10);
                                
                                return false;
                            }
                            
                            // Multiple event types to catch everything
                            closeBtn.onclick = handleCloseClick;
                            closeBtn.ontouchstart = handleCloseClick;
                            closeBtn.ontouchend = handleCloseClick;
                            closeBtn.onmousedown = handleCloseClick;
                            
                            // Also add event listeners as backup
                            closeBtn.addEventListener('click', handleCloseClick, true);
                            closeBtn.addEventListener('touchstart', handleCloseClick, true);
                            closeBtn.addEventListener('touchend', handleCloseClick, true);
                        }
                    }, 200);
                    
                    // Also ensure text is visible
                    const overlayContent = overlay.querySelector('.overlay-content');
                    const categoryLabel = overlay.querySelector('.category-label');
                    
                    if (overlayContent) {
                        overlayContent.style.color = 'white';
                        overlayContent.style.textAlign = 'center';
                        overlayContent.style.fontSize = '16px';
                    }
                    
                    if (categoryLabel) {
                        categoryLabel.style.color = 'white';
                        categoryLabel.style.fontSize = '24px';
                        categoryLabel.style.fontWeight = 'bold';
                        categoryLabel.style.marginBottom = '20px';
                    }
                }
            } else if (!item.classList.contains('active')) {
                document.body.style.overflow = '';
                console.log('🎯 Deactivating overlay via toggle...');
                // Reset overlay styling completely
                const overlay = item.querySelector('.mosaic-overlay');
                if (overlay) {
                    overlay.style.cssText = '';
                    console.log('🎯 Overlay styles completely reset');
                }
            }
            
            // Prevent default to avoid triggering hover on some devices
            e.preventDefault();
        }
        
        // Touch start - activate the overlay (on both item and overlay)
        item.addEventListener('touchstart', activateMosaicItem);
        
        // Add touch listener to the overlay and image for fullscreen behavior
        const overlay = item.querySelector('.mosaic-overlay');
        const image = item.querySelector('.mosaic-image');
        
        if (overlay) {
            overlay.addEventListener('touchstart', function(e) {
                console.log('🎯 Overlay touched - going fullscreen!');
                e.stopPropagation();
                e.preventDefault();
                activateMosaicItem.call(item, e);
            });
        }
        
        if (image) {
            image.addEventListener('touchstart', function(e) {
                console.log('🎯 Image touched - going fullscreen!');
                e.stopPropagation();
                e.preventDefault();
                activateMosaicItem.call(item, e);
            });
        }
        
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