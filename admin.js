
// DISTRICT ADMIN LOGIN

const SUPABASE_URL = "https://bubultgrmwoxnruawjro.supabase.co";
const SUPABASE_KEY = "sb_publishable_KDvOfiPF19untrz9vnpl_Q_gG4Ifu85";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const loginForm = document.getElementById("admin-login-form");
const message = document.getElementById("admin-message");

loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = document.getElementById("admin-email").value.trim();
    const password = document.getElementById("admin-password").value;

    const button = loginForm.querySelector("button");
    button.disabled = true;
    button.textContent = "PLEASE WAIT...";

    try {
        const { data, error } =
            await supabaseClient.auth.signInWithPassword({
                email: email,
                password: password
            });

        if (error) throw error;

        const { data: admin, error: adminError } =
            await supabaseClient
                .from("admin_users")
                .select("user_id")
                .eq("user_id", data.user.id)
                .maybeSingle();

        if (adminError) throw adminError;

        if (!admin) {
            await supabaseClient.auth.signOut();
            throw new Error("You are not authorized as an administrator.");
        }

        message.textContent = "LOGIN SUCCESSFUL!";

        window.location.href = "admin-dashboard.html";

    } catch (error) {
        message.textContent = error.message;
        button.disabled = false;
        button.textContent = "LOGIN TO DASHBOARD";
    }
});
