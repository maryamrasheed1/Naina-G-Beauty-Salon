const API_BASE_URL = "http://localhost:5000";
// Toast message
function showToast(message, type = "success") {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.style.display = "block";
    setTimeout(() => toast.style.display = "none", 3000);
}

// Logout
export function logout() {
    localStorage.removeItem("adminToken");
    window.location.href = "admin-login.html";
}

// Show Section
export function showSection(sectionId) {
    document.querySelectorAll(".admin-section").forEach(sec => sec.style.display = "none");
    document.getElementById(sectionId).style.display = "block";

    if (sectionId === "bookings") {
        fetchData("bookings", "bookingTable", ["_id", "name", "email", "service", "date", "time", "createdAt"]);
    } else if (sectionId === "users") {
        fetchData("users", "userTable", ["_id", "name", "email", "createdAt"]);
    } else {
        fetchData("messages", "messageTable", ["_id", "name", "email", "subject", "message", "createdAt"]);
    }
}

// Fetch Data
export async function fetchData(endpoint, tableId, keys) {
    const token = localStorage.getItem("adminToken");
    const tbody = document.querySelector(`#${tableId} tbody`);
    tbody.innerHTML = `<tr><td colspan="${keys.length}">Loading...</td></tr>`;

    try {
        const res = await fetch(`${API_BASE_URL}/api/admin/${endpoint}`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        // Handle unauthorized access
        if (res.status === 401) {
            showToast("Session expired, please login again", "error");
            logout();
            return;
        }

        // Handle non-OK responses
        if (!res.ok) {
            throw new Error(`Server responded with ${res.status}`);
        }

        const data = await res.json();
        if (!Array.isArray(data) || data.length === 0) {
            tbody.innerHTML = `<tr><td colspan="${keys.length}">No records found</td></tr>`;
            return;
        }

        tbody.innerHTML = "";
        data.forEach(item => {
            const row = document.createElement("tr");
            keys.forEach(key => {
                const cell = document.createElement("td");
                // Format date fields for better readability
                if (["createdAt", "date"].includes(key) && item[key]) {
                    cell.textContent = new Date(item[key]).toLocaleString();
                } else {
                    cell.textContent = item[key] || "—";
                }
                row.appendChild(cell);
            });
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error(`❌ Error fetching ${endpoint}:`, error);
        tbody.innerHTML = `<tr><td colspan="${keys.length}">Error loading data</td></tr>`;
        showToast("Error loading data, please try again", "error");
    }
}

// Initialize page after DOM is ready
document.addEventListener("DOMContentLoaded", () => {
    if (!localStorage.getItem("adminToken")) {
        window.location.href = "admin-login.html";
        return;
    }

    // Show default section
    showSection("bookings");

    // Navigation events
    document.querySelectorAll(".admin-link").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".admin-link").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            showSection(btn.dataset.section);
        });
    });

    // Logout
    document.getElementById("logoutBtn").addEventListener("click", logout);
});
