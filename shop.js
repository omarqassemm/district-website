// SHOP PRODUCT DATA
const shopProducts = [
    {
        id: "sweatshirt",
        name: "BURBERRY DOUBLE ZIPPER SWEATSHIRT",
        category: "sweatshirt",
        price: 900,
        originalPrice: 1199,
        image: "images/products/sweatshirt-front.jpeg",
        isNew: true
    },
    {
        id: "jacket",
        name: "ZARA LEATHER JACKET",
        category: "jacket",
        price: 1500,
        originalPrice: 1899,
        image: "images/products/jacket-front.jpeg",
        isNew: true
    }
];

const shopContainer = document.getElementById("shop-products");
const searchInput = document.getElementById("shop-search");
const sortSelect = document.getElementById("shop-sort");
const noProducts = document.getElementById("no-products");

const urlParams = new URLSearchParams(window.location.search);
let selectedCategory = urlParams.get("category") || "all";

// DISPLAY PRODUCTS
function displayShopProducts() {
    let filteredProducts = shopProducts.filter(function(product) {
        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        const searchText = searchInput.value.toLowerCase();

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    // SORT PRODUCTS
    if (sortSelect.value === "low-high") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (sortSelect.value === "high-low") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    shopContainer.innerHTML = "";

    noProducts.style.display =
        filteredProducts.length === 0 ? "block" : "none";

    filteredProducts.forEach(function(product) {
        const card = document.createElement("div");
        card.classList.add("product-card");
        card.style.cursor = "pointer";

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>

            <span class="new-label">NEW</span>

            <div class="shop-product-info">
                <h3>${product.name}</h3>
                <div class="shop-price">
    <p class="shop-product-price">${product.price} EGP</p>
    <span class="old-price">${product.originalPrice} EGP</span>
</div>

                </div>
        `;

        card.addEventListener("click", function() {
            window.location.href = `product.html?id=${product.id}`;
        });

        shopContainer.appendChild(card);
    });
}

// CATEGORY FILTERS

document.querySelectorAll(".filter-button").forEach(function(button) {

    if (button.dataset.category === selectedCategory) {
        button.classList.add("active");
    } else {
        button.classList.remove("active");
    }

    button.addEventListener("click", function() {

        document.querySelectorAll(".filter-button").forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");
        selectedCategory = button.dataset.category;

        displayShopProducts();
    });

});
  

// INSTANT SEARCH
searchInput.addEventListener("input", displayShopProducts);

// SORTING
sortSelect.addEventListener("change", displayShopProducts);

// INITIAL DISPLAY
displayShopProducts();