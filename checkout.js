
// DISTRICT CHECKOUT SYSTEM

const SUPABASE_URL = "https://bubultgrmwoxnruawjro.supabase.co";
const SUPABASE_KEY = "sb_publishable_KDvOfiPF19untrz9vnpl_Q_gG4Ifu85";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const checkoutForm = document.getElementById("checkout-form");
const checkoutTotal = document.getElementById("checkout-total");
const checkoutMessage = document.getElementById("checkout-message");

let cart = JSON.parse(localStorage.getItem("districtCart")) || [];

// DISPLAY ORDER TOTAL

function displayCheckoutTotal() {
    const total = cart.reduce(function(sum, item) {
        return sum + item.price * item.quantity;
    }, 0);

    checkoutTotal.textContent = total.toLocaleString() + " EGP";

    return total;
}

// CHECK CART

if (cart.length === 0) {
    checkoutMessage.textContent = "Your cart is empty.";

    const submitButton = checkoutForm.querySelector(
        'button[type="submit"]'
    );

    submitButton.disabled = true;
} else {
    displayCheckoutTotal();
}

// CONFIRM ORDER

checkoutForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    if (cart.length === 0) {
        checkoutMessage.textContent = "Your cart is empty.";
        return;
    }

    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const address = document.getElementById("customer-address").value.trim();

    if (!name || !phone || !address) {
        checkoutMessage.textContent = "Please complete all details.";
        return;
    }

    const submitButton = checkoutForm.querySelector(
        'button[type="submit"]'
    );

    submitButton.disabled = true;
    submitButton.textContent = "PLACING ORDER...";

    
try {
    const { data: sessionData, error: sessionError } =
        await supabaseClient.auth.getSession();

    if (sessionError) throw sessionError;

    const user = sessionData.session?.user || null;

    const order = {
        customer_name: name,
        phone: phone,
        address: address,
        items: cart,
        total: displayCheckoutTotal(),
        status: "new",
        user_id: user ? user.id : null
    };

    const { error } = await supabaseClient
        .from("orders")
        .insert(order);

    if (error) throw error;

    localStorage.removeItem("districtCart");
    cart = [];

    checkoutMessage.textContent =
        "YOUR ORDER HAS BEEN PLACED SUCCESSFULLY!";

    submitButton.textContent = "ORDER CONFIRMED";

    setTimeout(function() {
        window.location.href = "index.html";
    }, 2500);

} catch (error) {
    console.error(error);

    checkoutMessage.textContent =
        "Unable to place order: " + error.message;

    submitButton.disabled = false;
    submitButton.textContent = "CONFIRM ORDER";
}
});
