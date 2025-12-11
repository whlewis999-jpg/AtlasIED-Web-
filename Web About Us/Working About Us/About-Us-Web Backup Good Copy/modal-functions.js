// Video Modal Functions
function openVideoModal() {
  document.getElementById('videoModal').style.display = 'block';
  document.getElementById('videoFrame').src = 'https://player.vimeo.com/video/946344905?autoplay=1&title=0&byline=0&portrait=0';
  document.body.style.overflow = 'hidden'; // Prevent background scrolling
  
  // Force close button positioning
  setTimeout(function() {
    const closeBtn = document.querySelector('.video-modal-close');
    if (closeBtn) {
      closeBtn.style.setProperty('position', 'absolute', 'important');
      closeBtn.style.setProperty('top', '-40px', 'important');
      closeBtn.style.setProperty('right', '15px', 'important');
      closeBtn.style.setProperty('color', '#fff', 'important');
      closeBtn.style.setProperty('font-size', '35px', 'important');
      closeBtn.style.setProperty('font-weight', 'bold', 'important');
      closeBtn.style.setProperty('cursor', 'pointer', 'important');
      closeBtn.style.setProperty('z-index', '10000', 'important');
      closeBtn.style.setProperty('display', 'block', 'important');
    }
  }, 50);
}

function closeVideoModal() {
  document.getElementById('videoModal').style.display = 'none';
  document.getElementById('videoFrame').src = ''; // Stop video playback
  document.body.style.overflow = 'auto'; // Restore scrolling
}

// Close modal when clicking outside the video
document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('videoModal').onclick = function(event) {
    if (event.target === this) {
      closeVideoModal();
    }
  }
});

// Map Modal Functions
function openMapModal() {
  console.log('Opening map modal...');
  document.getElementById('mapModal').style.display = 'block';
  document.body.style.overflow = 'hidden'; // Prevent background scrolling
  
  // Load SVG content directly
  loadSVGContent();
}

// Function to load SVG content
function loadSVGContent() {
  console.log('Loading SVG content...');
  const mapContainer = document.getElementById('worldMapSVG');
  
  // Try direct URL first (works better on staging)
  fetch('https://i.atlasied.com/atlasied/home-page/world-map.min.svg')
    .then(response => {
      console.log('SVG response status:', response.status);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.text();
    })
    .then(svgContent => {
      console.log('SVG content loaded successfully from external URL');
      // Remove the XML declaration and insert the SVG directly
      const cleanSVG = svgContent.replace(/^<\?xml[^>]*\?>/, '').trim();
      mapContainer.innerHTML = cleanSVG;
      
      // Setup interactivity after SVG is loaded
      setTimeout(() => {
        setupMapInteractivity();
      }, 100);
    })
    .catch(error => {
      console.error('Error loading SVG from external URL:', error);
      // Fallback: try local file
      console.log('Trying local file fallback...');
      fetch('world-map.svg')
        .then(response => {
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          return response.text();
        })
        .then(svgContent => {
          console.log('Local SVG content loaded successfully');
          const cleanSVG = svgContent.replace(/^<\?xml[^>]*\?>/, '').trim();
          mapContainer.innerHTML = cleanSVG;
          setTimeout(() => {
            setupMapInteractivity();
          }, 100);
        })
        .catch(fallbackError => {
          console.error('Both external and local SVG loading failed:', fallbackError);
          console.log('Trying iframe fallback for staging environment...');
          // Final fallback: use iframe (works better on some staging environments)
          mapContainer.innerHTML = `
            <iframe 
              id="svgIframe" 
              src="https://i.atlasied.com/atlasied/home-page/world-map.min.svg" 
              style="width: 100%; height: 400px; border: none; background: white;"
              onload="handleIframeLoad()"
              onerror="handleIframeError()">
            </iframe>
          `;
        });
    });
}

// Iframe fallback handlers
function handleIframeLoad() {
  console.log('Iframe SVG loaded successfully');
  // For iframe, we'll use a simpler interaction (just show message)
  setTimeout(() => {
    const mapContainer = document.getElementById('worldMapSVG');
    const iframe = mapContainer.querySelector('iframe');
    if (iframe) {
      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position: absolute;
        top: 10px;
        left: 10px;
        background: rgba(0,0,0,0.8);
        color: white;
        padding: 10px;
        border-radius: 5px;
        font-size: 12px;
        z-index: 1000;
      `;
      overlay.innerHTML = 'Interactive features limited in this mode. Click cities in the list to see locations.';
      mapContainer.style.position = 'relative';
      mapContainer.appendChild(overlay);
    }
    // Setup basic interactivity for iframe mode
    setupBasicInteractivity();
  }, 500);
}

function handleIframeError() {
  console.error('Iframe SVG loading failed');
  const mapContainer = document.getElementById('worldMapSVG');
  mapContainer.innerHTML = '<p style="text-align: center; color: #666; padding: 40px;">Interactive map temporarily unavailable. Please try refreshing the page.</p>';
}

// Basic interactivity for iframe mode
function setupBasicInteractivity() {
  const locationItems = document.querySelectorAll('#mapModal .location-item');
  locationItems.forEach(item => {
    item.addEventListener('click', () => {
      // Remove active class from all items
      locationItems.forEach(i => {
        i.classList.remove('active');
        i.style.background = '';
        i.style.borderLeft = '3px solid transparent';
      });
      // Add active class to clicked item
      item.classList.add('active');
      item.style.background = '#e3f2fd';
      item.style.borderLeft = '3px solid #006cb7';
      
      console.log('Location selected:', item.textContent);
    });
  });
}

function closeMapModal() {
  document.getElementById('mapModal').style.display = 'none';
  document.body.style.overflow = 'auto'; // Restore scrolling
}

// Close map modal when clicking outside
document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('mapModal').onclick = function(event) {
    if (event.target === this) {
      closeMapModal();
    }
  }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    closeVideoModal();
    closeMapModal();
  }
});

// Interactive Map Functions
function setupMapInteractivity() {
  console.log('Setting up map interactivity...');
  const locationItems = document.querySelectorAll('#mapModal .location-item');
  const mapContainer = document.getElementById('worldMapSVG');
  const svgElement = mapContainer.querySelector('svg');
  
  console.log('Found', locationItems.length, 'location items');
  console.log('Map container:', mapContainer);
  console.log('SVG element:', svgElement);
  
  if (!svgElement) {
    console.log('SVG element not found');
    return;
  }
  
  // Country/Region mapping for SVG elements based on actual SVG structure
  const countryMapping = {
    'usa': ['us'],
    'france': ['fr'],
    'germany': ['de'],
    'china': ['cn'],
    'australia': ['au']
  };

  // Function to highlight country on map
  function highlightCountry(countryCode, highlight = true) {
    console.log('Trying to highlight:', countryCode, 'Highlight:', highlight);
    
    const mapContainer = document.getElementById('worldMapSVG');
    const svgElement = mapContainer.querySelector('svg');
    
    if (!svgElement) {
      console.log('SVG element not found');
      return;
    }
    
    console.log('Found SVG element:', svgElement);
    
    const possibleIds = countryMapping[countryCode] || [countryCode];
    console.log('Looking for IDs:', possibleIds);
    
    possibleIds.forEach(id => {
      console.log('Searching for element with ID:', id);
      
      // Try to find the country element by ID
      let countryElement = svgElement.getElementById(id);
      console.log('Found element by ID:', countryElement);
      
      if (countryElement) {
        console.log('Element tag:', countryElement.tagName);
        
        // If it's a group, apply styling to all paths within it
        if (countryElement.tagName.toLowerCase() === 'g') {
          const paths = countryElement.querySelectorAll('path');
          console.log('Found', paths.length, 'paths in group');
          paths.forEach((path, index) => {
            console.log('Styling path', index);
            if (highlight) {
              path.style.fill = '#87CEEB';
              path.style.stroke = '#4FC3F7';
              path.style.strokeWidth = '2px';
              path.setAttribute('data-highlighted', 'true');
            } else {
              path.style.fill = '#095b8e';
              path.style.stroke = '';
              path.style.strokeWidth = '';
              path.removeAttribute('data-highlighted');
            }
          });
        } else {
          // If it's a single path element
          console.log('Styling single element');
          if (highlight) {
            countryElement.style.fill = '#87CEEB';
            countryElement.style.stroke = '#4FC3F7';
            countryElement.style.strokeWidth = '2px';
            countryElement.setAttribute('data-highlighted', 'true');
          } else {
            countryElement.style.fill = '#095b8e';
            countryElement.style.stroke = '';
            countryElement.style.strokeWidth = '';
            countryElement.removeAttribute('data-highlighted');
          }
        }
      } else {
        console.log('No element found for ID:', id);
        // Try alternative selectors
        const alternatives = [
          `path[id="${id}"]`,
          `g[id="${id}"]`,
          `[data-country="${id}"]`,
          `[class*="${id}"]`
        ];
        
        alternatives.forEach(selector => {
          const altElement = svgElement.querySelector(selector);
          if (altElement) {
            console.log('Found element with selector:', selector, altElement);
            // Apply highlighting to the found element
            if (highlight) {
              altElement.style.fill = '#87CEEB';
              altElement.style.stroke = '#4FC3F7';
              altElement.style.strokeWidth = '2px';
              altElement.setAttribute('data-highlighted', 'true');
            } else {
              altElement.style.fill = '#095b8e';
              altElement.style.stroke = '';
              altElement.style.strokeWidth = '';
              altElement.removeAttribute('data-highlighted');
            }
          }
        });
      }
    });
  }

  // Add event listeners to location items
  locationItems.forEach(item => {
    const countryCode = item.getAttribute('data-country');
    
    // Click event for persistent highlighting
    item.addEventListener('click', () => {
      console.log('City clicked:', item.textContent, 'Country code:', countryCode);
      
      // Remove active class from all items
      locationItems.forEach(i => {
        i.classList.remove('active');
        i.style.background = '';
        i.style.borderLeft = '3px solid transparent';
      });
      // Add active class to clicked item
      item.classList.add('active');
      item.style.background = '#e3f2fd';
      item.style.borderLeft = '3px solid #006cb7';
      // Clear all country highlights first
      Object.keys(countryMapping).forEach(country => {
        highlightCountry(country, false);
      });
      // Highlight clicked country on map
      highlightCountry(countryCode, true);
    });
    
    item.addEventListener('mouseenter', () => {
      // Only show hover effect if not already active
      if (!item.classList.contains('active')) {
        item.style.background = '#f0f0f0';
        // Temporarily highlight country on hover (if not already highlighted)
        highlightCountry(countryCode, true);
      }
    });
    
    item.addEventListener('mouseleave', () => {
      // Remove hover effect if not active
      if (!item.classList.contains('active')) {
        item.style.background = '';
        // Remove temporary highlight on hover leave (if not clicked/active)
        highlightCountry(countryCode, false);
      }
    });
  });
}