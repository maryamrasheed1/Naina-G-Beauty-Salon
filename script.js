const API_BASE_URL = "http://localhost:5000";
// ===== TOAST MESSAGE FUNCTION =====
function showToast(message, type = "success") {
    const toastContainer = document.getElementById("toast");
    if (!toastContainer) {
        console.error("Toast container with ID 'toast' not found! Please add <div id='toast'></div> to your HTML.");
        return;
    }

    toastContainer.innerHTML = ''; // Clear any existing toasts

    const toast = document.createElement("div");
    toast.className = `toast-message ${type}`;
    toast.textContent = message;

    toastContainer.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => toast.classList.add("show"));

    // Hide and remove after 3s
    setTimeout(() => {
        toast.classList.remove("show");
        toast.addEventListener('transitionend', () => toast.remove(), { once: true });
    }, 3000);
}

document.addEventListener("DOMContentLoaded", () => {
    // Helper function
    const getInputValue = (id) => {
        const element = document.getElementById(id);
        return element ? element.value.trim() : "";
    };

    // =======================
    // ADMIN REGISTER FORM
    // =======================
    const adminRegisterForm = document.getElementById("adminRegisterForm");
    if (adminRegisterForm) {
        adminRegisterForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const name = getInputValue("adminName");
            const email = getInputValue("adminEmail");
            const password = getInputValue("adminPassword");
            const confirmPassword = getInputValue("adminConfirmPassword");

            if (!name || !email || !password || !confirmPassword) {
                return showToast("Please fill in all fields.", "error");
            }
            if (password !== confirmPassword) {
                return showToast("Passwords do not match.", "error");
            }

            try {
                const res = await fetch(`${API_BASE_URL}/api/admin/register`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name, email, password }),
                });
                const data = await res.json();

                if (res.ok) {
                    showToast(data.message || "Admin registered successfully!");
                    adminRegisterForm.reset();
                    setTimeout(() => (window.location.href = "admin-login.html"), 1500);
                } else {
                    showToast(data.message || "Registration failed.", "error");
                }
            } catch (error) {
                console.error("Admin Register Error:", error);
                showToast("Server error. Please try again.", "error");
            }
        });
    }

    // =======================
    // ADMIN LOGIN FORM
    // =======================
    const adminLoginForm = document.getElementById("adminLoginForm");
    if (adminLoginForm) {
        adminLoginForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const email = getInputValue("adminEmail");
            const password = getInputValue("adminPassword");

            if (!email || !password) {
                return showToast("Please enter email and password.", "error");
            }

            try {
                const res = await fetch(`${API_BASE_URL}/api/admin/login`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email, password }),
                });
                const data = await res.json();

                if (res.ok) {
                    localStorage.setItem("adminToken", data.token);
                    showToast("Login successful!");
                    setTimeout(() => (window.location.href = "admin.html"), 1500);
                } else {
                    showToast(data.message || "Invalid credentials.", "error");
                }
            } catch (error) {
                console.error("Admin Login Error:", error);
                showToast("Server error. Please try again.", "error");
            }
        });
    }

    
    // =======================
    // CONTACT FORM
    // =======================
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());

            if (!data.name || !data.email || !data.message) {
                return showToast("Please fill in all fields.", "error");
            }

            try {
                const res = await fetch(`${API_BASE_URL}/api/contacts`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data),
                });
                const result = await res.json();

                if (res.ok) {
                    showToast(result.message || "Message sent successfully!");
                    contactForm.reset();
                } else {
                    showToast(result.message || "Failed to send message.", "error");
                }
            } catch (error) {
                console.error("Contact Error:", error);
                showToast("Server error. Please try again.", "error");
            }
        });
    }

    // =======================
    // BOOKING FORM
    // =======================
    const bookingForm = document.getElementById("bookingForm");
    if (bookingForm) {
        bookingForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const formData = new FormData(bookingForm);
            const data = Object.fromEntries(formData.entries());

            if (!data.name || !data.email || !data.phone || !data.services|| !data.date || !data.time) {
                return showToast("Please fill in all booking details.", "error");
            }

            try {
                const res = await fetch(`${API_BASE_URL}/api/bookings`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data),
                });
                const result = await res.json();

                if (res.ok) {
                    showToast(result.message || "Booking successful!");
                    bookingForm.reset();
                } else {
                    showToast(result.message || "Failed to book.", "error");
                }
            } catch (error) {
                console.error("Booking Error:", error);
                showToast("Server error. Please try again.", "error");
            }
        });
    }

    // =======================
    // LOGOUT BUTTON (Global)
    // =======================
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("userToken");
            localStorage.removeItem("adminToken");
            showToast("Logged out successfully!");
            setTimeout(() => window.location.href = "login.html", 1500);
        });
    }

    // =======================
    // SCROLL EFFECT
    // =======================
    const header = document.querySelector("header");
    if (header) {
        window.addEventListener("scroll", () => {
            header.classList.toggle("sticky", window.scrollY > 0);
        });
    }

    // =======================
    // SERVICE CARD ANIMATIONS
    // =======================
    const serviceCards = document.querySelectorAll('.service-card');
    if (serviceCards.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        serviceCards.forEach((card) => observer.observe(card));
    }
});
