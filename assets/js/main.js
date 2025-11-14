/**
 * House Rental Website - Main JavaScript File
 * Handles data management, CRUD operations, and frontend logic
 */

// Sample data initialization
const sampleHouses = [
    {
        id: 1,
        title: "Modern Downtown Apartment",
        description: "Beautiful 2-bedroom apartment in the heart of downtown with stunning city views. Features include hardwood floors, updated kitchen with stainless steel appliances, spacious living area, and in-unit laundry. Walking distance to restaurants, shops, and public transportation. Perfect for professionals or small families.",
        location: "Downtown, City Center",
        price: 2500,
        bedrooms: 2,
        bathrooms: 2,
        status: "Available",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop"
    },
    {
        id: 2,
        title: "Cozy Suburban House",
        description: "Charming 3-bedroom house in quiet suburban neighborhood. Large backyard perfect for families, attached two-car garage, and close to schools. Features updated bathrooms, modern kitchen, hardwood floors throughout, and a finished basement. Great community with parks nearby.",
        location: "Westside, Maple Street",
        price: 3200,
        bedrooms: 3,
        bathrooms: 2.5,
        status: "Available",
        image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&h=400&fit=crop"
    },
    {
        id: 3,
        title: "Luxury Penthouse Suite",
        description: "Exclusive penthouse with panoramic views, modern amenities, rooftop terrace, and concierge service. Premium finishes throughout including marble countertops, designer fixtures, and smart home technology. Building amenities include gym, pool, and parking.",
        location: "Upper East Side",
        price: 5500,
        bedrooms: 3,
        bathrooms: 3,
        status: "Rented",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop"
    },
    {
        id: 4,
        title: "Beachfront Villa",
        description: "Stunning beachfront property with private beach access. Features open floor plan, floor-to-ceiling windows, outdoor entertainment area with built-in BBQ, and multiple decks. Wake up to ocean views and enjoy coastal living at its finest.",
        location: "Coastal Drive",
        price: 4800,
        bedrooms: 4,
        bathrooms: 3,
        status: "Available",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&h=400&fit=crop"
    },
    {
        id: 5,
        title: "Urban Studio Loft",
        description: "Modern studio loft in artistic district. High ceilings, exposed brick, and large windows create a unique living space. Includes updated kitchen, modern bathroom, and ample storage. Perfect for young professionals seeking an urban lifestyle.",
        location: "Arts District",
        price: 1800,
        bedrooms: 1,
        bathrooms: 1,
        status: "Available",
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop"
    },
    {
        id: 6,
        title: "Family Home with Garden",
        description: "Spacious family home with beautiful garden and patio. Updated kitchen with granite countertops, multiple living spaces, and dedicated home office. Master suite with walk-in closet. Perfect for entertaining with large dining room and outdoor space.",
        location: "Green Valley",
        price: 3500,
        bedrooms: 4,
        bathrooms: 2.5,
        status: "Rented",
        image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&h=400&fit=crop"
    }
];

// Initialize localStorage with sample data
function initializeData() {
    const existingData = localStorage.getItem('houseRentalData');
    
    if (!existingData) {
        const initialData = {
            houses: sampleHouses,
            lastUpdated: new Date().toISOString()
        };
        localStorage.setItem('houseRentalData', JSON.stringify(initialData));
        console.log('Initialized localStorage with sample data');
    }
}

// Get all houses from localStorage
function getHouses() {
    initializeData();
    const data = JSON.parse(localStorage.getItem('houseRentalData'));
    return data.houses || [];
}

// Get single house by ID
function getHouseById(id) {
    const houses = getHouses();
    return houses.find(house => house.id === parseInt(id));
}

// Save houses to localStorage
function saveHouses(houses) {
    const data = {
        houses: houses,
        lastUpdated: new Date().toISOString()
    };
    localStorage.setItem('houseRentalData', JSON.stringify(data));
    console.log('Data saved to localStorage');
}

// Add new house
function addHouse(houseData) {
    const houses = getHouses();
    const newHouse = {
        id: Date.now(), // Generate unique ID using timestamp
        ...houseData
    };
    houses.push(newHouse);
    saveHouses(houses);
    return newHouse;
}

// Update existing house
function updateHouse(id, updatedData) {
    const houses = getHouses();
    const index = houses.findIndex(house => house.id === parseInt(id));
    
    if (index !== -1) {
        houses[index] = {
            ...houses[index],
            ...updatedData,
            id: parseInt(id) // Preserve original ID
        };
        saveHouses(houses);
        return houses[index];
    }
    return null;
}

// Delete house
function deleteHouse(id) {
    const houses = getHouses();
    const filteredHouses = houses.filter(house => house.id !== parseInt(id));
    saveHouses(filteredHouses);
    return filteredHouses.length < houses.length; // Return true if deleted
}

// Load featured houses (for homepage)
function loadFeaturedHouses() {
    const houses = getHouses();
    const featuredHouses = houses.slice(0, 6); // Get first 6 houses
    const container = document.getElementById('featuredHouses');
    
    if (!container) return;
    
    if (featuredHouses.length === 0) {
        container.innerHTML = '<p class="text-center">No properties available at the moment.</p>';
        return;
    }
    
    container.innerHTML = featuredHouses.map(house => `
        <div class="house-card" onclick="viewHouseDetails(${house.id})">
            <div class="house-image">
                <img src="${house.image}" alt="${house.title}" loading="lazy">
                <span class="status-badge ${house.status.toLowerCase()}">${house.status}</span>
            </div>
            <div class="house-content">
                <h3>${house.title}</h3>
                <p class="location">
                    <i class="fas fa-map-marker-alt"></i> ${house.location}
                </p>
                <div class="house-features">
                    <span><i class="fas fa-bed"></i> ${house.bedrooms} Beds</span>
                    <span><i class="fas fa-bath"></i> ${house.bathrooms} Baths</span>
                </div>
                <div class="house-footer">
                    <span class="price">$${house.price.toLocaleString()}/mo</span>
                    <button class="btn-view" onclick="event.stopPropagation(); viewHouseDetails(${house.id})">
                        View Details
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Navigate to house details
function viewHouseDetails(id) {
    window.location.href = `details.html?id=${id}`;
}

// Get statistics for dashboard
function getStatistics() {
    const houses = getHouses();
    const available = houses.filter(h => h.status === 'Available').length;
    const rented = houses.filter(h => h.status === 'Rented').length;
    const totalRevenue = houses
        .filter(h => h.status === 'Rented')
        .reduce((sum, h) => sum + h.price, 0);
    
    return {
        total: houses.length,
        available: available,
        rented: rented,
        revenue: totalRevenue,
        averagePrice: houses.length > 0 
            ? Math.round(houses.reduce((sum, h) => sum + h.price, 0) / houses.length)
            : 0
    };
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Validate form data
function validateHouseForm(formData) {
    const errors = [];
    
    if (!formData.title || formData.title.trim().length < 5) {
        errors.push('Title must be at least 5 characters long');
    }
    
    if (!formData.description || formData.description.trim().length < 20) {
        errors.push('Description must be at least 20 characters long');
    }
    
    if (!formData.location || formData.location.trim().length < 3) {
        errors.push('Location is required');
    }
    
    if (!formData.price || formData.price < 100) {
        errors.push('Price must be at least $100');
    }
    
    if (!formData.bedrooms || formData.bedrooms < 1 || formData.bedrooms > 10) {
        errors.push('Bedrooms must be between 1 and 10');
    }
    
    if (!formData.bathrooms || formData.bathrooms < 1 || formData.bathrooms > 10) {
        errors.push('Bathrooms must be between 1 and 10');
    }
    
    if (!formData.image || !isValidUrl(formData.image)) {
        errors.push('Valid image URL is required');
    }
    
    return errors;
}

// Validate URL
function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Confirm dialog
function confirmAction(message) {
    return confirm(message);
}

// Search houses
function searchHouses(searchTerm) {
    const houses = getHouses();
    const term = searchTerm.toLowerCase();
    
    return houses.filter(house => 
        house.title.toLowerCase().includes(term) ||
        house.location.toLowerCase().includes(term) ||
        house.description.toLowerCase().includes(term)
    );
}

// Filter houses
function filterHouses(filters) {
    let houses = getHouses();
    
    // Search filter
    if (filters.search) {
        const term = filters.search.toLowerCase();
        houses = houses.filter(h => 
            h.title.toLowerCase().includes(term) ||
            h.location.toLowerCase().includes(term)
        );
    }
    
    // Price filter
    if (filters.priceRange) {
        switch(filters.priceRange) {
            case 'low':
                houses = houses.filter(h => h.price < 2500);
                break;
            case 'mid':
                houses = houses.filter(h => h.price >= 2500 && h.price <= 4000);
                break;
            case 'high':
                houses = houses.filter(h => h.price > 4000);
                break;
        }
    }
    
    // Bedroom filter
    if (filters.bedrooms && filters.bedrooms !== 'all') {
        houses = houses.filter(h => h.bedrooms === parseInt(filters.bedrooms));
    }
    
    // Status filter
    if (filters.status && filters.status !== 'all') {
        houses = houses.filter(h => h.status === filters.status);
    }
    
    return houses;
}

// Sort houses
function sortHouses(houses, sortBy) {
    const sorted = [...houses];
    
    switch(sortBy) {
        case 'price-asc':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-desc':
            return sorted.sort((a, b) => b.price - a.price);
        case 'bedrooms-asc':
            return sorted.sort((a, b) => a.bedrooms - b.bedrooms);
        case 'bedrooms-desc':
            return sorted.sort((a, b) => b.bedrooms - a.bedrooms);
        case 'title':
            return sorted.sort((a, b) => a.title.localeCompare(b.title));
        default:
            return sorted;
    }
}

// Export data (for backup)
function exportData() {
    const data = localStorage.getItem('houseRentalData');
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `house-rental-backup-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Import data (from backup)
function importData(fileInput) {
    const file = fileInput.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            localStorage.setItem('houseRentalData', JSON.stringify(data));
            showNotification('Data imported successfully!');
            location.reload();
        } catch (error) {
            showNotification('Error importing data: ' + error.message, 'error');
        }
    };
    reader.readAsText(file);
}

// Reset to default data
function resetToDefaultData() {
    if (confirmAction('Are you sure you want to reset all data to default? This cannot be undone.')) {
        localStorage.removeItem('houseRentalData');
        initializeData();
        showNotification('Data reset to defaults');
        location.reload();
    }
}

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    initializeData();
    console.log('House Rental App initialized');
});

// Log current data (for debugging)
function logData() {
    console.log('Current Houses:', getHouses());
    console.log('Statistics:', getStatistics());
}