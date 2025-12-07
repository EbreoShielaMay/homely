// Read query string
function getQueryParam(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name) || '';
}

function createResultCard(product) {
    return `
        <div class="product-card">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image" onclick="window.location.href='product-detail.html?id=${product.id}'" style="cursor:pointer">
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">$${product.price}</span>
                </div>
            </div>
        </div>
    `;
}

function performSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(); // return all products on empty query

    return products.filter(p => {
        return p.name.toLowerCase().includes(q) ||
               p.category.toLowerCase().includes(q) ||
               p.description.toLowerCase().includes(q);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const q = getQueryParam('q');
    const results = performSearch(decodeURIComponent(q || ''));
    const grid = document.getElementById('searchResultsGrid');
    const title = document.getElementById('resultsTitle');
    const summary = document.getElementById('resultsSummary');
    const noResults = document.getElementById('noResults');

    title.textContent = q ? `Results for "${q}"` : 'All Products';
    summary.textContent = `${results.length} product${results.length !== 1 ? 's' : ''} found`;

    if (results.length === 0) {
        grid.innerHTML = '';
        noResults.style.display = 'block';
        noResults.innerHTML = q ? `No products found for "<strong>${q}</strong>".` : 'No products available.';
        return;
    }

    noResults.style.display = 'none';
    grid.innerHTML = results.map(createResultCard).join('');

    // copy query into search input in header
    const searchInputPage = document.getElementById('searchInputPage');
    if (searchInputPage) searchInputPage.value = q;
});
