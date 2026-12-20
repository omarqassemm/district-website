const homeProducts = {
    sweatshirt: {
        name: "BURBERRY DOUBLE ZIPPER SWEATSHIRT",
        price: 900,
        originalPrice: 1199,
        front: "images/products/sweatshirt-front.jpeg",
        back: "images/products/sweatshirt-back.jpeg"
    },
    jacket: {
        name: "ZARA LEATHER JACKET",
        price: 1500,
        originalPrice: 1899,
        front: "images/products/jacket-front.jpeg",
        back: "images/products/jacket-back.jpeg"
    }
};

const featuredContainer = document.getElementById("featured-products");

Object.keys(homeProducts).forEach(function (id) {
    const product = homeProducts[id];

    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
        <div class="product-image">
            <img src="${product.front}" alt="${product.name}" class="front-image">
            <img src="${product.back}" alt="${product.name} back" class="back-image">
        </div>

        <div class="product-info">
            <h3>${product.name}</h3>
            <div class="home-price">
    <p>${product.price} EGP</p>
    <span class="old-price">${product.originalPrice} EGP</span>
</div>
        </div>

        <a href="product.html?id=${id}" class="view-product">
            VIEW PRODUCT
        </a>
    `;

    featuredContainer.appendChild(card);
});