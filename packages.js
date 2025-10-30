
const MOCK_PACKAGES_DATA = [
    {
        id: "PK101", title: "Kyoto Temple Trail", location: "Kyoto", country: "Japan", priceUSD: 480, basePrice: 600, // Added basePrice
        duration: "1 Week", category: "Culture",
        description: "Experience the alluring beauty and bustling energy of Kyoto through our immersive tour with a good guide.",
        image: "pics/kyoto.jpg",
        features: ["Flight & 4-Star Stay", "Bullet Train Pass", "Temple Entry Fees"]
    },
    {
        id: "PK102", title: "Alpine Adventure", location: "Jungfrau", country: "Switzerland", priceUSD: 3200, basePrice: 3500,
        duration: "7 Days", category: "Adventure",
        description: "Hike the Swiss Alps, explore charming villages, and enjoy breathtaking mountain views.",
        image: "pics/jungfrao.jpg",
        features: ["All-inclusive Resorts", "Mountain Guide", "Cable Car Passes"]
    },
    {
        id: "PK103", title: "Mediterranean Sunset", location: "Santorini", country: "Greece", priceUSD: 2500, basePrice: 2800,
        duration: "8 Days", category: "Relaxation",
        description: "A week of stunning sunsets and island hopping between Santorini and Mykonos.",
        image: "pics/santorini.jpg",
        features: ["Inter-island Ferry", "Boutique Hotel Stay", "Daily Breakfast"]
    },
    {
        id: "PK104", title: "Patagonian Trek", location: "Patagonia", country: "Argentina", priceUSD: 4500, basePrice: 5000,
        duration: "10 Days", category: "Adventure",
        description: "A rigorous trek through the stunning mountains and glaciers of Patagonia.",
        image: "pics/patagonia.jpg",
        features: ["Expert Mountain Guides", "All Meals Included", "Camping Gear Provided"]
    },
    {
        id: "PK105", title: "Dubai Luxury Getaway", location: "Dubai", country: "UAE", priceUSD: 2100, basePrice: 2300,
        duration: "4 Days", category: "Luxury",
        description: "Experience the opulence of Dubai with skyscraper views and desert safaris.",
        image: "pics/dubai.jpg",
        features: ["5-Star Hotel", "Burj Khalifa Access", "Private Desert Safari"]
    }
];

let packages = []; // Stores the full list of packages
const packageGrid = document.getElementById('package-grid');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const priceSort = document.getElementById('price-sort');
const loadingIndicator = document.getElementById('loading-indicator');

document.addEventListener('DOMContentLoaded', async () => {
    
    if (!packageGrid || !searchInput || !categoryFilter || !priceSort) {
        console.warn("Packages section elements not found. Skipping package initialization.");
        return;
    }

    if(loadingIndicator) loadingIndicator.style.display = 'block';
    
    await new Promise(resolve => setTimeout(resolve, 500)); 
    packages = MOCK_PACKAGES_DATA;
    
    if(loadingIndicator) loadingIndicator.style.display = 'none';

    populateFilters(packages);
    renderPackages(packages);

    searchInput.addEventListener('input', applyFilters);
    categoryFilter.addEventListener('change', applyFilters);
    priceSort.addEventListener('change', applyFilters);

    packageGrid.addEventListener('click', handleExploreClick);
});

/**
 * @param {Array} packageList - List of all packages.
 */
function populateFilters(packageList) {
    const categories = new Set(packageList.map(p => p.category));
    categoryFilter.innerHTML = '<option value="all">All Categories</option>'; // Reset and add 'All'
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
}

/**
 * @param {Array} filteredPackages 
 */
function renderPackages(filteredPackages) {
    packageGrid.innerHTML = '';
    
    if (filteredPackages.length === 0) {
        packageGrid.innerHTML = '<p style="text-align: center; font-size: 1.2em; color: #aaa;">No packages match your criteria. Try adjusting your filters.</p>';
        return;
    }

    filteredPackages.forEach(pkg => {
        const isSale = pkg.priceUSD < pkg.basePrice;

        const card = document.createElement('div');
        card.className = 'package-card';
        card.innerHTML = `
            <div class="card-image-container">
                <img src="${pkg.image}" alt="${pkg.title}" onerror="this.onerror=null;this.src='https://placehold.co/600x400/333/fff?text=Image+Unavailable';">
                ${isSale ? '<span class="sale-badge">SALE</span>' : ''}
                <div class="overlay-bar">
                    <span><i class="fa-regular fa-clock"></i> ${pkg.duration}</span>
                    <i class="fa-regular fa-envelope"></i>
                    <i class="fa-solid fa-link"></i>
                </div>
            </div>
            <div class="card-content">
                <div class="card-location">
                    <i class="fa-solid fa-location-dot"></i>
                    <h3>${pkg.location}</h3>
                </div>
                <p class="card-country">${pkg.country}</p>
                <p class="card-description">${pkg.description}</p>
                <div class="card-bottom">
                    <button class="card-button explore-btn" data-package-id="${pkg.id}">Details</button>
                    <div class="card-price-info">
                        <span class="from-text">From</span>
                        <span class="current-price">$${pkg.priceUSD.toLocaleString()}</span>
                        ${isSale ? `<span class="old-price">$${pkg.basePrice.toLocaleString()}</span>` : ''}
                    </div>
                </div>
            </div>
        `;
        packageGrid.appendChild(card);
    });
}


function applyFilters() {
    let filtered = [...packages];
    
    const searchTerm = searchInput.value.toLowerCase();
    if (searchTerm) {
        filtered = filtered.filter(pkg => 
            pkg.title.toLowerCase().includes(searchTerm) || 
            pkg.location.toLowerCase().includes(searchTerm) ||
            pkg.country.toLowerCase().includes(searchTerm) || 
            pkg.description.toLowerCase().includes(searchTerm)
        );
    }

    const selectedCategory = categoryFilter.value;
    if (selectedCategory !== 'all') {
        filtered = filtered.filter(pkg => pkg.category === selectedCategory);
    }
    
    const sortOrder = priceSort.value;
    if (sortOrder === 'low-to-high') {
        filtered.sort((a, b) => a.priceUSD - b.priceUSD);
    } else if (sortOrder === 'high-to-low') {
        filtered.sort((a, b) => b.priceUSD - a.priceUSD);
    }

    renderPackages(filtered);
}

/**
 * @param {Event} e - The click event.
 */
function handleExploreClick(e) {
    const targetButton = e.target.closest('.explore-btn');
    if (targetButton) {
        const packageId = targetButton.dataset.packageId;
        const selectedPackage = packages.find(pkg => pkg.id === packageId);
        
        if (selectedPackage) {
            localStorage.setItem('selectedPackageId', packageId);
            localStorage.setItem('currentPackageDetails', JSON.stringify(selectedPackage));
            
            window.location.href = 'package_detail.html';
        }
    }
}