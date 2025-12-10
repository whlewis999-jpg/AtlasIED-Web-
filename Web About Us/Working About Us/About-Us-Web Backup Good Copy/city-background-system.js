// City Background System - Vanilla JavaScript
// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Setting up city background system with vanilla JS...');
    
    // Get all city items and about content
    const cityItems = document.querySelectorAll('.city-item');
    const aboutContent = document.querySelector('.about-content');
    
    // Preload all map images to prevent flashing
    console.log('🔄 Preloading map images...');
    cityItems.forEach(function(cityItem) {
        const backgroundImage = cityItem.getAttribute('data-background');
        if (backgroundImage) {
            const preloadImg = new Image();
            preloadImg.src = backgroundImage;
            console.log('📸 Preloading:', backgroundImage);
        }
    });
    
    console.log('🔍 Found city items:', cityItems.length);
    console.log('🔍 Found about content:', aboutContent);
    console.log('🔍 About content class list:', aboutContent ? aboutContent.classList : 'NOT FOUND');
    
    // Check mobile map container
    const mobileMapContainer = document.getElementById('mobileMapContainer');
    console.log('📱 Mobile map container found:', mobileMapContainer);
    
    // Store original background for reset
    const originalBackground = aboutContent ? window.getComputedStyle(aboutContent).backgroundImage : 'none';
    console.log('💾 Original background stored:', originalBackground);
    
    if (!cityItems.length || !aboutContent) {
        console.error('City items or about content not found!');
        return;
    }
    
    // Set Phoenix as default active city on page load
    const phoenixCity = document.querySelector('.city-item[data-location="phoenix-az"]');
    
    if (phoenixCity) {
        console.log('🔥 Setting Phoenix as default active city');
        
        // Apply active styling to Phoenix
        phoenixCity.classList.add('city-active');
        phoenixCity.style.color = 'yellow';
        
        // Apply Phoenix map based on device
        const isMobile = window.innerWidth <= 768;
        const phoenixBackground = phoenixCity.getAttribute('data-background');
        
        if (isMobile && mobileMapContainer) {
            // Mobile: show Phoenix map in container
            mobileMapContainer.style.display = 'flex';
            mobileMapContainer.style.backgroundImage = 'url(' + phoenixBackground + ')';
            console.log('📱 Default: Applied Phoenix map to mobile container');
        } else {
            // Desktop: apply Phoenix background class
            aboutContent.classList.add('bg-phoenix-az');
            console.log('🖥️ Default: Applied Phoenix CSS class');
        }
    }
    
    // Add click event to each city item
    cityItems.forEach(function(cityItem, index) {
        console.log('Setting up city item', index, ':', cityItem.textContent);
        
        cityItem.addEventListener('click', function(event) {
            event.preventDefault();
            console.log('🎯 CLICK EVENT FIRED! City clicked:', this.textContent.trim());
            
            // Get background image from data attribute
            const backgroundImage = this.getAttribute('data-background');
            console.log('📸 Background image URL:', backgroundImage);
            
            // Remove active styling from all city items
            cityItems.forEach(function(item) {
                item.classList.remove('city-active');
                item.style.color = '';
                item.style.fontWeight = '';
                item.style.textDecoration = '';
                item.style.backgroundColor = '';
                item.style.borderLeft = '';
                item.style.paddingLeft = '';
            });
            
            // Add active styling to clicked item
            this.classList.add('city-active');
            this.style.color = '#006cb7';
            this.style.fontWeight = 'bold';
            this.style.textDecoration = 'underline';
            this.style.backgroundColor = 'rgba(0, 107, 183, 0.15)';
            this.style.borderLeft = '3px solid #006cb7';
            this.style.paddingLeft = '15px';
            
            // Apply background using CSS class for instant switching
            if (aboutContent) {
                const location = this.getAttribute('data-location');
                const backgroundImage = this.getAttribute('data-background');
                const isMobile = window.innerWidth <= 768;
                
                console.log('🔍 Debug info:');
                console.log('   Location:', location);
                console.log('   Background image:', backgroundImage);
                console.log('   Is mobile:', isMobile);
                console.log('   Mobile container found:', !!mobileMapContainer);
                console.log('   Window width:', window.innerWidth);
                
                // Remove all existing background classes
                aboutContent.className = aboutContent.className.replace(/\bbg-[\w-]+\b/g, '');
                
                if (isMobile && mobileMapContainer) {
                    // On mobile: show map in dedicated container below content
                    console.log('📱 Applying mobile map...');
                    mobileMapContainer.style.display = 'flex';
                    mobileMapContainer.style.backgroundImage = 'url(' + backgroundImage + ')';
                    console.log('📱 Mobile container style after:', mobileMapContainer.style.cssText);
                    console.log('📱 Mobile: Applied map to mobile container:', backgroundImage);
                } else if (!isMobile) {
                    // On desktop: apply background class as before
                    console.log('🖥️ Applying desktop background...');
                    if (location) {
                        aboutContent.classList.add('bg-' + location);
                        console.log('🖥️ Desktop: Applied CSS class: bg-' + location);
                    }
                    // Hide mobile container on desktop
                    if (mobileMapContainer) {
                        mobileMapContainer.style.display = 'none';
                    }
                } else {
                    console.error('❌ Mobile detected but container not found!');
                }
            } else {
                console.error('❌ About content missing');
            }
        });
        
        // Add hover effects
        cityItem.addEventListener('mouseenter', function() {
            if (!this.classList.contains('city-active')) {
                this.style.backgroundColor = 'rgba(0, 136, 204, 0.1)';
                this.style.cursor = 'pointer';
                this.style.paddingLeft = '10px';
                this.style.transition = 'all 0.3s ease';
            }
        });
        
        cityItem.addEventListener('mouseleave', function() {
            if (!this.classList.contains('city-active')) {
                this.style.backgroundColor = '';
                this.style.cursor = '';
                this.style.paddingLeft = '';
            }
        });
        
        // Make sure city item has proper cursor
        cityItem.style.cursor = 'pointer';
        
        // Add double-click to reset background
        cityItem.addEventListener('dblclick', function() {
            console.log('🔄 Double-click detected - resetting background');
            aboutContent.style.backgroundImage = originalBackground;
            
            // Remove all active classes
            cityItems.forEach(function(item) {
                item.classList.remove('city-active');
                item.style.color = '';
                item.style.fontWeight = '';
                item.style.textDecoration = '';
                item.style.backgroundColor = '';
                item.style.borderLeft = '';
                item.style.paddingLeft = '';
            });
        });
    });
    
    console.log('✅ City background system initialized successfully');
    console.log('💡 Tip: Double-click any city to reset background');
    
    // Handle window resize to switch between desktop and mobile display
    window.addEventListener('resize', function() {
        const isMobile = window.innerWidth <= 768;
        const activeCity = document.querySelector('.city-item.city-active');
        
        if (activeCity && mobileMapContainer) {
            const backgroundImage = activeCity.getAttribute('data-background');
            const location = activeCity.getAttribute('data-location');
            
            if (isMobile) {
                // Switch to mobile display
                aboutContent.className = aboutContent.className.replace(/\bbg-[\w-]+\b/g, '');
                mobileMapContainer.style.display = 'block';
                mobileMapContainer.style.backgroundImage = 'url(' + backgroundImage + ')';
            } else {
                // Switch to desktop display
                mobileMapContainer.style.display = 'none';
                aboutContent.classList.add('bg-' + location);
            }
        }
    });
});

// Backup initialization with a slight delay
setTimeout(function() {
    if (document.readyState === 'complete') {
        console.log('🔄 Running backup initialization...');
        const event = new Event('DOMContentLoaded');
        document.dispatchEvent(event);
    }
}, 1000);