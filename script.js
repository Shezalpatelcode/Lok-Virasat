// Homepage functionality

// Load districts on page load
document.addEventListener('DOMContentLoaded', function() {
    loadDistricts();
});

// Load and display all districts
function loadDistricts() {
    const districtsList = document.getElementById('districtsList');
    if (!districtsList) return;
    
    districtsList.innerHTML = '';
    
    sampleData.districts.forEach(district => {
        const card = createDistrictCard(district);
        districtsList.appendChild(card);
    });
}

// Create district card element
function createDistrictCard(district) {
    const card = document.createElement('div');
    card.className = 'district-card';
    card.onclick = () => navigateToDistrict(district.id);
    
    const summary = district.description.substring(0, 120) + '...';
    
    card.innerHTML = `
        <h4 class="district-name">${district.name}</h4>
        <p class="district-state">${district.state}, ${district.region} India</p>
        <p class="district-summary">${summary}</p>
    `;
    
    return card;
}

// Navigate to district page
function navigateToDistrict(districtId) {
    window.location.href = `district.html?id=${districtId}`;
}

// Navigate to product page
function navigateToProduct(productId) {
    window.location.href = `product.html?id=${productId}`;
}

// Handle search
function handleSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const query = searchInput.value.trim();
    
    if (!query) {
        searchResults.innerHTML = '';
        return;
    }
    
    const results = searchContent(query);
    displaySearchResults(results);
}

// Display search results
function displaySearchResults(results) {
    const searchResults = document.getElementById('searchResults');
    searchResults.innerHTML = '';
    
    if (results.districts.length === 0 && results.products.length === 0) {
        searchResults.innerHTML = '<p class="empty-message">No results found</p>';
        return;
    }
    
    // Display district results
    if (results.districts.length > 0) {
        const districtsHeader = document.createElement('h4');
        districtsHeader.textContent = 'Districts';
        districtsHeader.style.marginBottom = '0.5rem';
        searchResults.appendChild(districtsHeader);
        
        results.districts.forEach(district => {
            const item = document.createElement('div');
            item.className = 'search-result-item';
            item.onclick = () => navigateToDistrict(district.id);
            item.innerHTML = `
                <div class="search-result-title">${district.name}</div>
                <div class="search-result-meta">${district.state}</div>
            `;
            searchResults.appendChild(item);
        });
    }
    
    // Display product results
    if (results.products.length > 0) {
        const productsHeader = document.createElement('h4');
        productsHeader.textContent = 'Products';
        productsHeader.style.marginTop = '1rem';
        productsHeader.style.marginBottom = '0.5rem';
        searchResults.appendChild(productsHeader);
        
        results.products.forEach(product => {
            const item = document.createElement('div');
            item.className = 'search-result-item';
            item.onclick = () => navigateToProduct(product.id);
            item.innerHTML = `
                <div class="search-result-title">${product.name}</div>
                <div class="search-result-meta">District: ${product.districtName}</div>
            `;
            searchResults.appendChild(item);
        });
    }
}

// Allow search on Enter key
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                handleSearch();
            }
        });
    }
});
