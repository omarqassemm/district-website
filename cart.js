
// DISTRICT SHOPPING CART

let cart = JSON.parse(localStorage.getItem("districtCart")) || [];

const cartItemsContainer = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const checkoutButton = document.getElementById("checkout-button");

// DISPLAY CART

function displayCart() {
    cartItemsContainer.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <h2>YOUR CART IS EMPTY</h2>
                <p>DISCOVER YOUR NEXT FAVORITE PIECE.</p>
                <a href="shop.html">CONTINUE SHOPPING</a>
            </div>
        `;

        cartTotal.textContent = "0 EGP";
        return;
    }

    cart.forEach(function(item, index) {
        total += item.price * item.quantity;

        const cartItem = document.createElement("div");
        cartItem.classList.add("cart-item");

        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p>COLOR: ${item.color}</p>
                <p>SIZE: ${item.size}</p>
                <p>${item.price} EGP</p>

                <div class="cart-quantity">
                    <button onclick="changeQuantity(${index}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                </div>

                <button class="remove-item"
                    onclick="removeItem(${index})">
                    REMOVE
                </button>
            </div>
        `;

        cartItemsContainer.appendChild(cartItem);
    });

    cartTotal.textContent = total.toLocaleString() + " EGP";
}

// CHANGE QUANTITY

function changeQuantity(index, change) {
    cart[index].quantity += change;

    if (cart[index].quantity < 1) {
        cart[index].quantity = 1;
    }

    saveCart();
}

// REMOVE ITEM

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
}

// SAVE CART

function saveCart() {
    localStorage.setItem("districtCart", JSON.stringify(cart));
    displayCart();
}

// CHECKOUT

checkoutButton.addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    window.location.href = "checkout.html";
});

// INITIAL DISPLAY

displayCart();
