
// DISTRICT CUSTOMER AUTHENTICATION

const SUPABASE_URL = "https://bubultgrmwoxnruawjro.supabase.co";
const SUPABASE_KEY = "sb_publishable_KDvOfiPF19untrz9vnpl_Q_gG4Ifu85";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

let isSignUp = false;

const form = document.getElementById("account-form");
const fullName = document.getElementById("full-name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const title = document.getElementById("form-title");
const description = document.getElementById("form-description");
const submitButton = document.getElementById("submit-button");
const switchForm = document.getElementById("switch-form");
const forgotPassword = document.getElementById("forgot-password");
const message = document.getElementById("account-message");

// SWITCH BETWEEN LOGIN AND SIGN UP

switchForm.addEventListener("click", function () {
    isSignUp = !isSignUp;

    fullName.hidden = !isSignUp;
    fullName.required = isSignUp;

    title.textContent = isSignUp ? "CREATE ACCOUNT" : "WELCOME BACK";

    description.textContent = isSignUp
        ? "Create your DISTRICT account."
        : "Sign in to your DISTRICT account.";

    submitButton.textContent = isSignUp ? "CREATE ACCOUNT" : "SIGN IN";

    switchForm.textContent = isSignUp
        ? "Already have an account? Sign in"
        : "Create an account";

    forgotPassword.hidden = isSignUp;
    message.textContent = "";
});

// LOGIN AND SIGN UP

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    message.textContent = "Please wait...";

    try {
        let result;

        if (isSignUp) {
            result = await supabaseClient.auth.signUp({
                email: email.value.trim(),
                password: password.value,
                options: {
                    data: {
                        full_name: fullName.value.trim()
                    }
                }
            });
        } else {
            result = await supabaseClient.auth.signInWithPassword({
                email: email.value.trim(),
                password: password.value
            });
        }

        if (result.error) throw result.error;

        if (isSignUp && !result.data.session) {
            message.textContent =
                "Account created! Please check your email to confirm your account.";
            return;
        }

        if (!isSignUp) {
            message.textContent = "Login successful!";

            setTimeout(function () {
                window.location.href = "index.html";
            }, 1000);
        }

    } catch (error) {
        message.textContent = error.message;
    }
});

// FORGOT PASSWORD

forgotPassword.addEventListener("click", async function () {
    if (!email.value.trim()) {
        message.textContent = "Please enter your email address first.";
        return;
    }

    const { error } = await supabaseClient.auth.resetPasswordForEmail(
        email.value.trim(),
        {
            redirectTo: window.location.origin + "/account.html"
        }
    );

    message.textContent = error
        ? error.message
        : "Password reset link sent to your email.";
});
