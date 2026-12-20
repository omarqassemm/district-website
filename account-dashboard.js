
// DISTRICT CUSTOMER DASHBOARD

const SUPABASE_URL = "https://bubultgrmwoxnruawjro.supabase.co";
const SUPABASE_KEY = "sb_publishable_KDvOfiPF19untrz9vnpl_Q_gG4Ifu85";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const customerName = document.getElementById("customer-name");
const customerEmail = document.getElementById("customer-email");
const customerOrders = document.getElementById("customer-orders");
const logoutButton = document.getElementById("logout-button");

// LOAD CUSTOMER ACCOUNT

async function loadAccount() {

    const { data, error } = await supabaseClient.auth.getUser();

    if (error || !data.user) {
        window.location.href = "account.html";
        return;
    }

    const user = data.user;

    customerName.textContent =
        user.user_metadata.full_name || "DISTRICT CUSTOMER";

    customerEmail.textContent = user.email;

    loadOrders(user.id);
}

// LOAD CUSTOMER ORDERS

async function loadOrders(userId) {

    const { data, error } = await supabaseClient
        .from("orders")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

    if (error) {
        customerOrders.textContent =
            "Unable to load orders right now.";
        console.error(error);
        return;
    }

    if (!data || data.length === 0) {
        customerOrders.innerHTML = `
            <p class="order-empty">
                YOU HAVE NO ORDERS YET.
            </p>
            <a href="shop.html">START SHOPPING</a>
        `;
        return;
    }

    customerOrders.innerHTML = "";

    data.forEach(function(order) {

        const orderElement = document.createElement("div");
        orderElement.classList.add("order-item");

        const heading = document.createElement("h3");
        heading.textContent = "ORDER #" + order.id;

        const total = document.createElement("p");
        total.textContent = "TOTAL: " + order.total + " EGP";

        const status = document.createElement("p");
        status.textContent = "STATUS: " + order.status.toUpperCase();

        orderElement.append(heading, total, status);
        customerOrders.appendChild(orderElement);

    });
}

// LOG OUT

logoutButton.addEventListener("click", async function() {

    const { error } = await supabaseClient.auth.signOut();

    if (error) {
        alert(error.message);
        return;
    }

    window.location.href = "account.html";
});

loadAccount();
