new DataTable('#dataTable');


function handleLogout() {
    if (confirm("Apakah kamu yakin ingin keluar?")) {
        window.location.href = "../index.html";
    }
}

// Sidebar toggle (mobile)
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const hamburgerBtn = document.getElementById("hamburgerBtn");

function toggleSidebar(show) {
    sidebar.classList.toggle("show", show);
    sidebarOverlay.classList.toggle("show", show);
}

hamburgerBtn.addEventListener("click", () =>
    toggleSidebar(!sidebar.classList.contains("show"))
);
sidebarOverlay.addEventListener("click", () => toggleSidebar(false));
