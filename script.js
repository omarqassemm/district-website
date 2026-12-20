// DISTRICT PRODUCT DATA

const products = {
    sweatshirt: {
        name: "BURBERRY DOUBLE ZIPPER SWEATSHIRT",
        price: 900,
        description: "Designed for everyday expression. A clean silhouette that brings comfort and confidence together.",
        images: {
            front: "images/products/sweatshirt-front.jpeg",
            back: "images/products/sweatshirt-back.jpeg"
        },
        colors: ["White", "Grey", "Black"],
        sizes: ["M", "L", "XL", "XXL"]
    },

    jacket: {
        name: "ZARA LEATHER JACKET",
        price: 1500,
        description: "A refined everyday essential. Minimal design, distinctive character, and effortless style.",
        images: {
            front: "images/products/jacket-front.jpeg",
            back: "images/products/jacket-back.jpeg"
        },
        colors: ["Black"],
        sizes: ["M", "L", "XL", "XXL"]
    }
};
// GET PRODUCT ID FROM URL

const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get("id");

const currentProduct = products[productId];

if (!currentProduct && window.location.pathname.includes("product.html")) {
    window.location.href = "index.html";
}
// DISPLAY PRODUCT INFORMATION

if (currentProduct) {
    document.getElementById("product-name").textContent = currentProduct.name;

    document.getElementById("product-price").textContent =
        currentProduct.price + " EGP";

    document.getElementById("product-description").textContent =
        currentProduct.description;

    document.getElementById("main-product-image").src =
        currentProduct.images.front;

    document.getElementById("front-thumbnail").src =
        currentProduct.images.front;

    document.getElementById("back-thumbnail").src =
        currentProduct.images.back;

    document.getElementById("sticky-product-price").textContent =
        currentProduct.price + " EGP";
}
// PRODUCT IMAGE SWITCHING

const mainImage = document.getElementById("main-product-image");
const frontThumbnail = document.getElementById("front-thumbnail");
const backThumbnail = document.getElementById("back-thumbnail");

frontThumbnail.classList.add("active");

frontThumbnail.addEventListener("click", function () {
    mainImage.src = currentProduct.images.front;

    frontThumbnail.classList.add("active");
    backThumbnail.classList.remove("active");
});

backThumbnail.addEventListener("click", function () {
    mainImage.src = currentProduct.images.back;

    backThumbnail.classList.add("active");
    frontThumbnail.classList.remove("active");
});
// PRODUCT COLOR SELECTION

const colorContainer = document.getElementById("product-colors");
const selectedColorText = document.getElementById("selected-color");

let selectedColor = currentProduct.colors[0];

const colorValues = {
    Black: "#000000",
    White: "#FFFFFF",
    Grey: "#808080"
};

currentProduct.colors.forEach(function (color) {
    const circle = document.createElement("button");

    circle.classList.add("color-circle");
    circle.style.backgroundColor = colorValues[color];
    circle.setAttribute("aria-label", color);

    if (color === selectedColor) {
        circle.classList.add("active");
    }

    circle.addEventListener("click", function () {
        selectedColor = color;
        selectedColorText.textContent = color.toUpperCase();

        document.querySelectorAll(".color-circle").forEach(function (item) {
            item.classList.remove("active");
        });

        circle.classList.add("active");
    });

    colorContainer.appendChild(circle);
});

selectedColorText.textContent = selectedColor.toUpperCase();
// PRODUCT SIZE SELECTION

const sizeContainer = document.getElementById("product-sizes");

let selectedSize = null;

currentProduct.sizes.forEach(function (size) {
    const button = document.createElement("button");

    button.classList.add("size-button");
    button.textContent = size;

    button.addEventListener("click", function () {
        selectedSize = size;

        document.querySelectorAll(".size-button").forEach(function (item) {
            item.classList.remove("active");
        });

        button.classList.add("active");
    });

    sizeContainer.appendChild(button);
});
// PRODUCT QUANTITY

let quantity = 1;

const quantityDisplay = document.getElementById("product-quantity");

document.getElementById("increase-quantity").addEventListener("click", function () {
    quantity++;
    quantityDisplay.textContent = quantity;
});

document.getElementById("decrease-quantity").addEventListener("click", function () {
    if (quantity > 1) {
        quantity--;
        quantityDisplay.textContent = quantity;
    }
});
// ADD PRODUCT TO CART

function addProductToCart() {
    if (!selectedSize) {
        document.getElementById("cart-message").textContent =
            "Please select a size first.";
        return;
    }

    let cart = JSON.parse(localStorage.getItem("districtCart")) || [];

    const cartItem = {
        id: productId,
        name: currentProduct.name,
        price: currentProduct.price,
        color: selectedColor,
        size: selectedSize,
        quantity: quantity,
        image: currentProduct.images.front
    };

    cart.push(cartItem);

    localStorage.setItem("districtCart", JSON.stringify(cart));

    document.getElementById("cart-message").textContent =
        "Added to Cart successfully!";
}

document.getElementById("add-to-cart").addEventListener("click", addProductToCart);
// MOBILE STICKY CART

const stickyCart = document.getElementById("mobile-sticky-cart");
const stickyButton = document.getElementById("sticky-add-to-cart");
const originalCartButton = document.getElementById("add-to-cart");

// Hide sticky button initially
stickyCart.classList.add("hidden");

// Use the same ADD TO CART function
stickyButton.addEventListener("click", addProductToCart);

// Show sticky button when the original button leaves the screen
const cartObserver = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) {
        stickyCart.classList.add("hidden");
    } else {
        stickyCart.classList.remove("hidden");
    }
});

cartObserver.observe(originalCartButton);
// PRODUCT ACCORDION

const accordionItems = document.querySelectorAll(".accordion-item");

accordionItems.forEach(function (item) {
    const button = item.querySelector(".accordion-button");
    const symbol = button.querySelector("span");

    button.addEventListener("click", function () {
        accordionItems.forEach(function (otherItem) {
            otherItem.classList.remove("active");
            otherItem.querySelector("span").textContent = "+";
        });

        if (!item.classList.contains("active")) {
            item.classList.add("active");
            symbol.textContent = "−";
        }
    });
});

// RECOMMENDED PRODUCTS

const recommendedContainer = document.getElementById("recommended-products");

Object.keys(products).forEach(function (id) {
    const product = products[id];

    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
        <div class="product-image">
            <img src="${product.images.front}" alt="${product.name}">
        </div>

        <div class="product-info">
            <h3>${product.name}</h3>
            <p>${product.price} EGP</p>
        </div>

        <a href="product.html?id=${id}" class="view-product">
            VIEW PRODUCT
        </a>
    `;

    recommendedContainer.appendChild(card);
});