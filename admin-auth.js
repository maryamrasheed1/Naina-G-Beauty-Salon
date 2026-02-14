// Automatically set base URL based on environment
const baseUrl = "http://localhost:5000";
// === Toast Notification ===
// This function now accepts an optional 'type' parameter for styling the toast message.
function showToast(message, type = "success") {
    const toast = document.createElement("div");
    // Add 'toast' class for base styling and 'type' class (e.g., 'success', 'error')
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    // Show the toast with a slight delay for CSS transitions
    setTimeout(() => toast.classList.add("show"), 100);
    // Hide and remove the toast after 3 seconds
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ---------------------------
// ADMIN REGISTER FORM
// Handles the submission of the admin registration form.
// ---------------------------
const adminRegisterForm = document.querySelector("#adminRegisterForm");

if (adminRegisterForm) {
    adminRegisterForm.addEventListener("submit", async (e) => {
        e.preventDefault(); // Prevent default form submission

        // Get trimmed values from form fields
        const name = adminRegisterForm.name.value.trim();
        const email = adminRegisterForm.email.value.trim();
        const password = adminRegisterForm.password.value.trim();
        const confirmPassword = adminRegisterForm.confirmPassword.value.trim();

        // Validate if all fields are filled
        if (!name || !email || !password || !confirmPassword) {
            showToast("All fields are required.", "error"); // Use showToast for error
            return;
        }

        // Validate if passwords match
        if (password !== confirmPassword) {
            showToast("Passwords do not match.", "error"); // Use showToast for error
            return;
        }

        try {
            // Send registration request to the backend API
            const response = await fetch(`${API_BASE_URL}/api/admin/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password }),
            });

            const data = await response.json(); // Parse JSON response
            if (response.ok) {
                showToast("Admin registered successfully!", "success"); // Use showToast for success
                adminRegisterForm.reset(); // Clear form fields
                // Redirect to admin login page after successful registration
                setTimeout(() => (window.location.href = "admin-login.html"), 2000);
            } else {
                // Display error message from the backend or a generic one
                showToast(data.message || "Registration failed.", "error");
            }
        } catch (error) {
            console.error("Registration error:", error);
            showToast("Server error. Please try again.", "error"); // Use showToast for server errors
        }
    });
}

// ---------------------------
// ADMIN LOGIN FORM
// Handles the submission of the admin login form.
// ---------------------------
const adminLoginForm = document.querySelector("#adminLoginForm");

if (adminLoginForm) {
    adminLoginForm.addEventListener("submit", async (e) => {
        e.preventDefault(); // Prevent default form submission

        // Get trimmed values from form fields
        const email = adminLoginForm.email.value.trim();
        const password = adminLoginForm.password.value.trim();

        // Validate if email and password are provided
        if (!email || !password) {
            showToast("Please enter both email and password.", "error"); // Use showToast for error
            return;
        }

        try {
            // Send login request to the backend API
            const res = await fetch(`${API_BASE_URL}/api/admin/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json(); // Parse JSON response
            // If response is not OK (e.g., 401, 404, 500), throw an error
            if (!res.ok) throw new Error(data.message || "Login failed");

            // Store admin token in localStorage for future authenticated requests
            // IMPORTANT: Storing only the token string, not an object, for consistency with admin.js
            localStorage.setItem("adminToken", data.token);

            showToast("Login successful!", "success"); // Use showToast for success
            // Redirect to the admin dashboard page
            setTimeout(() => (window.location.href = "admin.html"), 1500);
        } catch (err) {
            console.error("Admin login error:", err);
            showToast(err.message || "Login failed", "error"); // Use showToast for login errors
        }
    });
}
