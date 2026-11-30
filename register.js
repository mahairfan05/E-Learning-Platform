const SUPABASE_URL = "https://imztolkmojjpwrnkbocy.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_U7Z-mQExGyHZdGzq212M3w_KIHM1IDi";

// Connect to Supabase
const client = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

// Get the HTML elements

const registerForm = document.getElementById("registerForm");
const message = document.getElementById("message");

message.textContent = "";

registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match!";
        return;
    }

    message.textContent = "Creating your account...";

    const submitButton = registerForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;

    try {
        const { data, error } = await client.auth.signUp({
            email: email,
            password: password,
            options: {
                emailRedirectTo: "http://127.0.0.1:5500/register.html"
            }
        });

        if (error) {
            message.textContent = error.message;
            return;
        }

        if (data.user && data.session) {
            message.textContent =
                "Registration successful! Your account has been created.";
        } else if (data.user) {
            message.textContent =
                "Registration successful! Check your email for the verification link.";
        } else {
            message.textContent =
                "Please check your email for further instructions.";
        }

    } catch (error) {
        console.error(error);
        message.textContent =
            "Something went wrong. Please check the Console for details.";
    } finally {
        submitButton.disabled = false;
    }
});
