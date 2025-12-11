/**
 * Leaflet Interactive Map for AtlasIED Global Facilities
 */

/**
 * SVG World Map Manager for AtlasIED Global Facilities
 */

console.log('SVG Map JavaScript file loaded successfully');

class SVGMapManager {
  constructor() {
    this.activeMarker = null;
    this.init();
  }

  init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.initMap());
    } else {
      this.initMap();
    }
  }

  initMap() {
    console.log('Initializing SVG World Map...');
    
    // Check if required elements exist
    const mapContainer = document.querySelector('.svg-map-container');
    const markers = document.querySelectorAll('.facility-marker');
    const legendItems = document.querySelectorAll('.location-item');
    
    console.log('Map container found:', !!mapContainer);
    console.log('Markers found:', markers.length);
    console.log('Legend items found:', legendItems.length);
    
    // Setup legend interactions
    this.setupLegendInteractions();
    
    // Setup facility marker interactions
    this.setupMarkerInteractions();
    
    console.log('SVG Map initialization complete');
  }

  setupMarkerInteractions() {
    const markers = document.querySelectorAll('.facility-marker');
    console.log('Setting up interactions for', markers.length, 'markers');
    
    markers.forEach(marker => {
      marker.addEventListener('click', () => {
        console.log('Marker clicked:', marker.dataset.location);
        this.highlightMarker(marker);
      });
    });
  }

  setupLegendInteractions() {
    const locationItems = document.querySelectorAll('.location-item');
    console.log('Found location items:', locationItems.length);
    
    locationItems.forEach(item => {
      item.addEventListener('click', () => {
        const locationText = item.querySelector('.legend-text').textContent;
        console.log('Clicked location:', locationText);
        this.highlightLocationByName(locationText);
        this.updateLocationSelection(item);
      });
    });
  }

  highlightLocationByName(locationName) {
    console.log('Looking for marker with location:', locationName);
    
    // Remove previous highlight
    if (this.activeMarker) {
      this.activeMarker.classList.remove('active');
    }

    // Find marker by location name
    const markers = document.querySelectorAll('.facility-marker');
    console.log('Found markers:', markers.length);
    
    const targetMarker = Array.from(markers).find(marker => {
      const markerLocation = marker.dataset.location;
      console.log('Checking marker location:', markerLocation, 'against:', locationName);
      return markerLocation === locationName;
    });

    console.log('Target marker found:', targetMarker);
    
    if (targetMarker) {
      this.highlightMarker(targetMarker);
    } else {
      console.warn('No marker found for location:', locationName);
    }
  }

  highlightMarker(marker) {
    console.log('Highlighting marker:', marker);
    
    // Remove previous highlight
    if (this.activeMarker) {
      this.activeMarker.classList.remove('active');
    }

    // Add highlight to new marker
    marker.classList.add('active');
    this.activeMarker = marker;

    // Show popup immediately and keep it visible longer
    const popup = marker.querySelector('.marker-popup');
    if (popup) {
      popup.style.opacity = '1';
      popup.style.visibility = 'visible';
      console.log('Popup shown for marker');
      
      // Hide popup after 5 seconds instead of 3
      setTimeout(() => {
        if (popup.style.opacity === '1') {
          popup.style.opacity = '0';
          popup.style.visibility = 'hidden';
        }
      }, 5000);
    } else {
      console.warn('No popup found for marker');
    }
  }

  updateLocationSelection(selectedItem) {
    // Remove active class from all location items
    const locationItems = document.querySelectorAll('.location-item');
    locationItems.forEach(item => item.classList.remove('active'));
    
    // Add active class to selected item
    selectedItem.classList.add('active');
  }
}

// Initialize the map when the page loads
document.addEventListener('DOMContentLoaded', () => {
  new SVGMapManager();
});

// Add CSS for enhanced styling
const additionalStyle = document.createElement('style');
additionalStyle.textContent = `
  .legend-item.active {
    background-color: rgba(255, 59, 48, 0.2);
    border: 1px solid var(--atlasied-primary);
    transform: translateX(5px);
  }
`;
document.head.appendChild(additionalStyle);

// Color mapping for different facility types
const markerColors = {
  headquarters: '#dc3545',
  manufacturing: '#007bff',
  office: '#28a745',
  distribution: '#ffc107'
};

class LeafletMapManager {
  constructor() {
    this.map = null;
    this.markers = [];
    this.activeLocationMarker = null;
    this.init();
  }

  init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.initMap());
    } else {
      this.initMap();
    }
  }

  initMap() {
    const mapContainer = document.getElementById('leafletMap');
    if (!mapContainer) {
      console.warn('Leaflet map container not found');
      return;
    }

    // Initialize the map centered on the world view
    this.map = L.map('leafletMap', {
      center: [20, 0], // Center of world view
      zoom: 2,
      zoomControl: true,
      scrollWheelZoom: true,
      doubleClickZoom: true,
      boxZoom: true,
      keyboard: true,
      dragging: true,
      touchZoom: true
    });

    // Add blue-themed tile layer (OpenStreetMap with blue styling)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
      tileSize: 256,
      zoomOffset: 0
    }).addTo(this.map);
    // Add custom styling
    this.addCustomStyles();

    // Add facility markers
    this.addFacilityMarkers();

    // Add legend interactions
    this.setupLegendInteractions();
  }

  addCustomStyles() {
    // Remove any existing leaflet custom styles first
    const oldStyles = document.querySelectorAll('style[id*="leaflet-custom-styles"]');
    oldStyles.forEach(style => style.remove());
    
    // Add custom CSS for the map with timestamp to force refresh
    const style = document.createElement('style');
    style.id = 'leaflet-custom-styles-' + Date.now();
    style.textContent = `
      /* Force transparent background - Updated ${new Date().toISOString()} */
      .leaflet-container {
        background-color: transparent !important;
        background: none !important;
      }
      
      .leaflet-tile-pane {
        background: transparent !important;
      }
      
      .leaflet-map-pane {
        background: transparent !important;
      }
      
      .leaflet-tile-container {
        background: transparent !important;
      }
      
      /* Remove any default leaflet backgrounds */
      .leaflet-container.leaflet-touch-zoom {
        background: transparent !important;
      }
      
      .leaflet-container.leaflet-touch-drag {
        background: transparent !important;
      }
      
      .custom-marker {
        width: 20px;
        height: 20px;
        border-radius: 50%;
        border: 3px solid #ffffff;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
        cursor: pointer;
      }
      
      .leaflet-popup-content-wrapper {
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        background: linear-gradient(to bottom, #ffffff 0%, #f8f9fa 100%);
      }
      
      .leaflet-popup-content {
        margin: 16px 20px;
        font-family: 'Roboto', sans-serif;
      }
      
      .popup-title {
        font-family: 'Montserrat', sans-serif;
        font-weight: 600;
        font-size: 1.1rem;
        color: #1e3a8a;
        margin: 0 0 8px 0;
      }
      
      .popup-location {
        color: #006cb7;
        font-weight: 500;
        margin: 0 0 8px 0;
      }
      
      .popup-description {
        color: #4a5568;
        font-size: 0.9rem;
        margin: 0 0 12px 0;
        line-height: 1.4;
      }
      
      .popup-link {
        display: inline-block;
        background: #006cb7;
        color: white;
        padding: 6px 12px;
        border-radius: 4px;
        text-decoration: none;
        font-size: 0.85rem;
        font-weight: 500;
        transition: background 0.2s ease;
      }
      
      .popup-link:hover {
        background: #004a87;
        color: white;
        text-decoration: none;
      }
    `;
    document.head.appendChild(style);
  }

  addFacilityMarkers() {
    facilitiesData.forEach(facility => {
      // Create custom marker
      const markerHtml = `<div class="custom-marker" style="background-color: ${markerColors[facility.type]};"></div>`;
      
      const customIcon = L.divIcon({
        html: markerHtml,
        className: 'custom-div-icon',
        iconSize: [20, 20],
        iconAnchor: [10, 10],
        popupAnchor: [0, -10]
      });

      // Create marker
      const marker = L.marker([facility.lat, facility.lng], {
        icon: customIcon
      }).addTo(this.map);

      // Create popup content
      const popupContent = `
        <div class="facility-popup">
          <h4 class="popup-title">${facility.name}</h4>
          <p class="popup-location">${facility.location}</p>
          <p class="popup-description">${facility.description}</p>
          ${facility.projectUrl !== '#' ? 
            `<a href="${facility.projectUrl}" class="popup-link" target="_blank">Learn More</a>` : 
            ''
          }
        </div>
      `;

      marker.bindPopup(popupContent, {
        maxWidth: 300,
        className: 'custom-popup'
      });

      // Store marker with type for filtering
      marker.facilityType = facility.type;
      this.markers.push(marker);
    });
  }

  setupLegendInteractions() {
    const locationItems = document.querySelectorAll('.location-item');
    
    locationItems.forEach(item => {
      item.addEventListener('click', () => {
        const lat = parseFloat(item.dataset.lat);
        const lng = parseFloat(item.dataset.lng);
        const zoom = parseInt(item.dataset.zoom) || 10;
        
        this.highlightLocation(lat, lng, zoom);
        this.updateLocationSelection(item);
      });
    });
  }

  highlightLocation(lat, lng, zoom) {
    // Remove previous highlight marker if exists
    if (this.activeLocationMarker) {
      this.map.removeLayer(this.activeLocationMarker);
    }

    // Add a temporary highlight marker (no zoom change)
    this.activeLocationMarker = L.circleMarker([lat, lng], {
      radius: 15,
      fillColor: '#ff3b30',
      color: '#ffffff',
      weight: 3,
      opacity: 1,
      fillOpacity: 0.3
    }).addTo(this.map);

    // Make the highlight marker pulse
    this.activeLocationMarker._path.style.animation = 'pulse 2s infinite';

    // Find and open popup for the facility at this location
    const facilityMarker = this.markers.find(marker => {
      const markerLatLng = marker.getLatLng();
      return Math.abs(markerLatLng.lat - lat) < 0.01 && Math.abs(markerLatLng.lng - lng) < 0.01;
    });

    if (facilityMarker) {
      facilityMarker.openPopup();
    }
  }

  updateLocationSelection(selectedItem) {
    // Remove active class from all location items
    const locationItems = document.querySelectorAll('.location-item');
    locationItems.forEach(item => item.classList.remove('active'));
    
    // Add active class to selected item
    selectedItem.classList.add('active');
  }
}

// Initialize the map when the page loads
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM loaded, initializing SVG Map Manager...');
  new SVGMapManager();
});

// Add CSS for enhanced styling
const additionalStyle = document.createElement('style');
additionalStyle.textContent = `
  .legend-item.active {
    background-color: rgba(255, 59, 48, 0.2);
    border: 1px solid var(--atlasied-primary);
    transform: translateX(5px);
  }
`;
document.head.appendChild(additionalStyle);