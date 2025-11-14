/**
 * House Rental Website - Admin JavaScript
 * Handles admin-specific functionality including charts and dashboard
 */

// Load charts using basic HTML/CSS (no Chart.js dependency)
function loadCharts() {
    loadStatusChart();
    loadBedroomsChart();
}

// Load status distribution chart
function loadStatusChart() {
    const stats = getStatistics();
    const canvas = document.getElementById('statusChart');
    
    if (!canvas) return;
    
    const total = stats.total;
    const availablePercent = total > 0 ? (stats.available / total) * 100 : 0;
    const rentedPercent = total > 0 ? (stats.rented / total) * 100 : 0;
    
    // Create simple bar chart using HTML/CSS
    canvas.innerHTML = `
        <div style="width: 100%; height: 100%; display: flex; flex-direction: column; justify-content: space-around; padding: 20px;">
            <div style="margin-bottom: 20px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span style="font-weight: 600; color: #28a745;">Available (${stats.available})</span>
                    <span style="font-weight: 600;">${availablePercent.toFixed(1)}%</span>
                </div>
                <div style="width: 100%; height: 30px; background: #e9ecef; border-radius: 8px; overflow: hidden;">
                    <div style="width: ${availablePercent}%; height: 100%; background: linear-gradient(90deg, #28a745, #20c997); transition: width 1s ease;"></div>
                </div>
            </div>
            <div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span style="font-weight: 600; color: #dc3545;">Rented (${stats.rented})</span>
                    <span style="font-weight: 600;">${rentedPercent.toFixed(1)}%</span>
                </div>
                <div style="width: 100%; height: 30px; background: #e9ecef; border-radius: 8px; overflow: hidden;">
                    <div style="width: ${rentedPercent}%; height: 100%; background: linear-gradient(90deg, #dc3545, #e83e8c); transition: width 1s ease;"></div>
                </div>
            </div>
            ${total === 0 ? '<p style="text-align: center; color: #6c757d; margin-top: 20px;">No data available</p>' : ''}
        </div>
    `;
}

// Load bedrooms distribution chart
function loadBedroomsChart() {
    const houses = getHouses();
    const canvas = document.getElementById('bedroomsChart');
    
    if (!canvas) return;
    
    // Count properties by bedrooms
    const bedroomCounts = {};
    houses.forEach(house => {
        const beds = house.bedrooms;
        bedroomCounts[beds] = (bedroomCounts[beds] || 0) + 1;
    });
    
    // Get max count for scaling
    const maxCount = Math.max(...Object.values(bedroomCounts), 1);
    
    // Create bar chart
    let chartHTML = '<div style="width: 100%; height: 100%; display: flex; flex-direction: column; padding: 20px;">';
    
    if (Object.keys(bedroomCounts).length === 0) {
        chartHTML += '<p style="text-align: center; color: #6c757d; margin: auto;">No data available</p>';
    } else {
        chartHTML += '<div style="flex: 1; display: flex; align-items: flex-end; justify-content: space-around; gap: 10px;">';
        
        Object.entries(bedroomCounts)
            .sort((a, b) => parseInt(a[0]) - parseInt(b[0]))
            .forEach(([beds, count]) => {
                const heightPercent = (count / maxCount) * 100;
                const colors = ['#0078FF', '#667eea', '#764ba2', '#f093fb', '#4facfe'];
                const color = colors[parseInt(beds) - 1] || colors[0];
                
                chartHTML += `
                    <div style="flex: 1; display: flex; flex-direction: column; align-items: center;">
                        <div style="width: 100%; height: 200px; display: flex; align-items: flex-end; justify-content: center;">
                            <div style="width: 60%; background: ${color}; height: ${heightPercent}%; border-radius: 8px 8px 0 0; display: flex; align-items: center; justify-content: center; color: white; font-weight: 600; transition: height 1s ease;">
                                ${count}
                            </div>
                        </div>
                        <div style="margin-top: 10px; font-weight: 600; color: #495057;">${beds} ${beds == 1 ? 'Bed' : 'Beds'}</div>
                    </div>
                `;
            });
        
        chartHTML += '</div>';
    }
    
    chartHTML += '</div>';
    canvas.innerHTML = chartHTML;
}

// Generate sample chart for demonstration
function generateSampleChart(canvasId, type = 'bar') {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    
    canvas.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #6c757d;">
            <div style="text-align: center;">
                <i class="fas fa-chart-${type}" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.3;"></i>
                <p>Chart visualization</p>
            </div>
        </div>
    `;
}

// Refresh dashboard data
function refreshDashboard() {
    if (typeof loadDashboardStats === 'function') loadDashboardStats();
    if (typeof loadRecentProperties === 'function') loadRecentProperties();
    if (typeof loadCharts === 'function') loadCharts();
    if (typeof loadSystemInfo === 'function') loadSystemInfo();
    showNotification('Dashboard refreshed successfully!');
}

// Export admin report
function exportAdminReport() {
    const stats = getStatistics();
    const houses = getHouses();
    
    const report = {
        generatedAt: new Date().toISOString(),
        statistics: stats,
        properties: houses.map(h => ({
            id: h.id,
            title: h.title,
            location: h.location,
            price: h.price,
            bedrooms: h.bedrooms,
            bathrooms: h.bathrooms,
            status: h.status
        }))
    };
    
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `house-rental-report-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('Report exported successfully!');
}

// Generate CSV export
function exportToCSV() {
    const houses = getHouses();
    
    // Create CSV header
    let csv = 'ID,Title,Location,Price,Bedrooms,Bathrooms,Status\n';
    
    // Add data rows
    houses.forEach(house => {
        csv += `${house.id},"${house.title}","${house.location}",${house.price},${house.bedrooms},${house.bathrooms},${house.status}\n`;
    });
    
    // Create and download file
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `properties-${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('CSV exported successfully!');
}

// Bulk update status
function bulkUpdateStatus(ids, newStatus) {
    if (!confirmAction(`Are you sure you want to update ${ids.length} properties to "${newStatus}"?`)) {
        return;
    }
    
    ids.forEach(id => {
        updateHouse(id, { status: newStatus });
    });
    
    showNotification(`${ids.length} properties updated successfully!`);
    
    // Reload page if on manage houses page
    if (typeof loadHousesTable === 'function') {
        loadHousesTable();
    }
}

// Calculate revenue trends
function getRevenueTrends() {
    const houses = getHouses();
    const rentedProperties = houses.filter(h => h.status === 'Rented');
    
    const trends = {
        current: rentedProperties.reduce((sum, h) => sum + h.price, 0),
        count: rentedProperties.length,
        average: rentedProperties.length > 0 
            ? Math.round(rentedProperties.reduce((sum, h) => sum + h.price, 0) / rentedProperties.length)
            : 0,
        highest: rentedProperties.length > 0 
            ? Math.max(...rentedProperties.map(h => h.price))
            : 0,
        lowest: rentedProperties.length > 0 
            ? Math.min(...rentedProperties.map(h => h.price))
            : 0
    };
    
    return trends;
}

// Get property insights
function getPropertyInsights() {
    const houses = getHouses();
    
    if (houses.length === 0) {
        return {
            mostCommonBedrooms: 0,
            averagePrice: 0,
            mostExpensive: null,
            mostAffordable: null,
            occupancyRate: 0
        };
    }
    
    // Most common bedroom count
    const bedroomCounts = {};
    houses.forEach(h => {
        bedroomCounts[h.bedrooms] = (bedroomCounts[h.bedrooms] || 0) + 1;
    });
    const mostCommonBedrooms = Object.entries(bedroomCounts)
        .sort((a, b) => b[1] - a[1])[0][0];
    
    // Average price
    const averagePrice = Math.round(houses.reduce((sum, h) => sum + h.price, 0) / houses.length);
    
    // Most expensive and affordable
    const sortedByPrice = [...houses].sort((a, b) => b.price - a.price);
    const mostExpensive = sortedByPrice[0];
    const mostAffordable = sortedByPrice[sortedByPrice.length - 1];
    
    // Occupancy rate
    const rented = houses.filter(h => h.status === 'Rented').length;
    const occupancyRate = Math.round((rented / houses.length) * 100);
    
    return {
        mostCommonBedrooms: parseInt(mostCommonBedrooms),
        averagePrice,
        mostExpensive,
        mostAffordable,
        occupancyRate
    };
}

// Display insights
function displayInsights() {
    const insights = getPropertyInsights();
    
    console.log('=== Property Insights ===');
    console.log(`Most common bedrooms: ${insights.mostCommonBedrooms}`);
    console.log(`Average price: $${insights.averagePrice}`);
    console.log(`Occupancy rate: ${insights.occupancyRate}%`);
    if (insights.mostExpensive) {
        console.log(`Most expensive: ${insights.mostExpensive.title} - $${insights.mostExpensive.price}`);
    }
    if (insights.mostAffordable) {
        console.log(`Most affordable: ${insights.mostAffordable.title} - $${insights.mostAffordable.price}`);
    }
}

// Validate bulk import
function validateBulkImport(data) {
    const errors = [];
    
    if (!data.houses || !Array.isArray(data.houses)) {
        errors.push('Invalid data format: "houses" array is required');
        return errors;
    }
    
    data.houses.forEach((house, index) => {
        const houseErrors = validateHouseForm(house);
        if (houseErrors.length > 0) {
            errors.push(`Property ${index + 1}: ${houseErrors.join(', ')}`);
        }
    });
    
    return errors;
}

// Search within admin
function adminSearch(searchTerm) {
    const houses = getHouses();
    const results = houses.filter(house => 
        house.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        house.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        house.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    return results;
}

// Get dashboard summary
function getDashboardSummary() {
    const stats = getStatistics();
    const insights = getPropertyInsights();
    const trends = getRevenueTrends();
    
    return {
        statistics: stats,
        insights: insights,
        revenue: trends,
        lastUpdated: new Date().toISOString()
    };
}

// Admin logging
function logAdminAction(action, details) {
    const log = {
        timestamp: new Date().toISOString(),
        action: action,
        details: details
    };
    
    console.log('[Admin Action]', log);
    
    // In a real app, this would be sent to a server
    // For now, we just log to console
}

// Initialize admin features
function initAdmin() {
    console.log('Admin panel initialized');
    
    // Log initial statistics
    console.log('Current Statistics:', getStatistics());
    
    // Display insights
    displayInsights();
}

// Auto-refresh dashboard (optional)
function startAutoRefresh(intervalMinutes = 5) {
    setInterval(() => {
        refreshDashboard();
        console.log('Dashboard auto-refreshed');
    }, intervalMinutes * 60 * 1000);
}

// Format numbers for display
function formatNumber(num) {
    return new Intl.NumberFormat('en-US').format(num);
}

// Calculate percentage change
function calculatePercentageChange(oldValue, newValue) {
    if (oldValue === 0) return newValue > 0 ? 100 : 0;
    return ((newValue - oldValue) / oldValue) * 100;
}

// Generate random color for charts
function generateChartColor(index) {
    const colors = [
        '#0078FF', '#667eea', '#764ba2', '#f093fb', '#4facfe',
        '#28a745', '#ffc107', '#dc3545', '#17a2b8', '#6c757d'
    ];
    return colors[index % colors.length];
}

// Check storage capacity
function checkStorageCapacity() {
    const data = localStorage.getItem('houseRentalData');
    if (!data) return { used: 0, percentage: 0 };
    
    const sizeInBytes = new Blob([data]).size;
    const sizeInKB = sizeInBytes / 1024;
    const sizeInMB = sizeInKB / 1024;
    
    // LocalStorage typically has 5-10MB limit
    const estimatedLimit = 5 * 1024; // 5MB in KB
    const percentage = (sizeInKB / estimatedLimit) * 100;
    
    return {
        used: sizeInKB,
        usedMB: sizeInMB,
        percentage: percentage,
        warning: percentage > 80
    };
}

// Display storage warning if needed
function checkStorageWarning() {
    const capacity = checkStorageCapacity();
    
    if (capacity.warning) {
        console.warn(`Storage capacity: ${capacity.percentage.toFixed(1)}% used`);
        showNotification(`Storage is ${capacity.percentage.toFixed(1)}% full. Consider exporting and cleaning data.`, 'warning');
    }
}

// Initialize admin on page load
document.addEventListener('DOMContentLoaded', function() {
    // Only run admin init if we're on an admin page
    if (window.location.pathname.includes('/admin/')) {
        initAdmin();
        checkStorageWarning();
    }
});

// Export admin functions for console access
window.adminTools = {
    refreshDashboard,
    exportAdminReport,
    exportToCSV,
    getPropertyInsights,
    displayInsights,
    getDashboardSummary,
    checkStorageCapacity,
    getRevenueTrends
};