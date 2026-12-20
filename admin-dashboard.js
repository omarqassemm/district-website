
// DISTRICT ADMIN DASHBOARD

const SUPABASE_URL = "https://bubultgrmwoxnruawjro.supabase.co";
const SUPABASE_KEY = "sb_publishable_KDvOfiPF19untrz9vnpl_Q_gG4Ifu85";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const ordersContainer = document.getElementById("orders");
const message = document.getElementById("message");
const logoutButton = document.getElementById("logout-button");

async function loadOrders() {
    message.textContent = "Checking admin access...";

    try {
        const { data: sessionData, error: sessionError } =
            await supabaseClient.auth.getSession();

        if (sessionError) throw sessionError;

        const user = sessionData.session?.user;

        if (!user) {
            window.location.href = "admin.html";
            return;
        }

        const { data: admin, error: adminError } = await supabaseClient
            .from("admin_users")
            .select("user_id")
            .eq("user_id", user.id)
            .maybeSingle();

        if (adminError) throw adminError;

        if (!admin) {
            await supabaseClient.auth.signOut();
            window.location.href = "admin.html";
            return;
        }

        message.textContent = "Loading orders...";

        const { data: orders, error } = await supabaseClient
            .from("orders")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) throw error;

        displayOrders(orders || []);

    } catch (error) {
        console.error(error);
        message.textContent = "Error: " + error.message;
    }
}

function displayOrders(orders) {
    ordersContainer.innerHTML = "";

    if (orders.length === 0) {
        message.textContent = "NO ORDERS YET.";
        return;
    }

    message.textContent = "TOTAL ORDERS: " + orders.length;

    orders.forEach(function(order) {
        const card = document.createElement("section");
        card.className = "order";

        const title = document.createElement("h2");
        title.textContent = "ORDER #" + order.id;

        const customer = document.createElement("p");
        customer.textContent = "CUSTOMER: " + order.customer_name;

        const phone = document.createElement("p");
        phone.textContent = "PHONE: " + order.phone;

        const address = document.createElement("p");
        address.textContent = "ADDRESS: " + order.address;

        const total = document.createElement("p");
        total.textContent = "TOTAL: " + Number(order.total).toLocaleString() + " EGP";

        const date = document.createElement("p");
        date.textContent = "DATE: " + new Date(order.created_at).toLocaleString();

        const items = document.createElement("div");
        items.className = "order-items";

        const orderItems = Array.isArray(order.items) ? order.items : [];
        items.textContent = orderItems.map(function(item) {
            return `${item.name} | Color: ${item.color} | Size: ${item.size} | Qty: ${item.quantity}`;
        }).join("\n");

        const statusRow = document.createElement("div");
        statusRow.className = "status-row";

        const statusLabel = document.createElement("strong");
        statusLabel.textContent = "STATUS:";

        const statusSelect = document.createElement("select");

        ["new", "processing", "shipped", "delivered", "cancelled"]
            .forEach(function(status) {
                const option = document.createElement("option");
                option.value = status;
                option.textContent = status.toUpperCase();
                if (status === order.status) option.selected = true;
                statusSelect.appendChild(option);
            });

        const saveButton = document.createElement("button");
        saveButton.textContent = "UPDATE STATUS";

        saveButton.addEventListener("click", async function() {
            saveButton.disabled = true;
            saveButton.textContent = "SAVING...";

            const { error } = await supabaseClient
                .from("orders")
                .update({ status: statusSelect.value })
                .eq("id", order.id);

            if (error) {
                alert("Could not update order: " + error.message);
                saveButton.disabled = false;
                saveButton.textContent = "UPDATE STATUS";
                return;
            }

            order.status = statusSelect.value;
            saveButton.textContent = "SAVED";
            saveButton.disabled = false;
        });

        statusRow.append(statusLabel, statusSelect, saveButton);

        card.append(title, customer, phone, address, total, date, items, statusRow);
        ordersContainer.appendChild(card);
    });
}

logoutButton.addEventListener("click", async function() {
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
        alert(error.message);
        return;
    }

    window.location.href = "admin.html";
});

loadOrders();
