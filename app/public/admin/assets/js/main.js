// Highlight active link
document.addEventListener("DOMContentLoaded", () => {
    const currentPath = window.location.pathname.split("/").pop();
    document.querySelectorAll(".sidebar .nav-link").forEach(link => {
        if (link.getAttribute("href") === currentPath) {
            link.classList.add("active");
        }
    });

    // Sidebar toggle
    const toggleBtn = document.getElementById("sidebarToggle");
    const sidebar = document.querySelector(".sidebar");
    const mainContent = document.querySelector(".content");

    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            sidebar.classList.toggle("collapsed");
            mainContent.classList.toggle("expanded");
        });
    }
});

document.getElementById('printBtn').addEventListener('click', () => {
    window.print();
});

document.getElementById('exportBtn').addEventListener('click', () => {
    // For demonstration, export dummy CSV with report summary info
    const csvContent = [
        ['Metric', 'Value'],
        ['Total Revenue', '₹2.3L'],
        ['Outstanding Payments', '₹45K'],
        ['Top Course', 'Web Development']
    ].map(e => e.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'paycademy_reports_summary.csv';
    a.click();
    URL.revokeObjectURL(url);
});

const backToTop = document.querySelector('.back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 200) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");

    let isValid = true;

    emailError.style.display = "none";
    passwordError.style.display = "none";

    if (!email.value || !email.value.includes("@")) {
        emailError.style.display = "block";
        isValid = false;
    }

    if (!password.value) {
        passwordError.style.display = "block";
        isValid = false;
    }

    if (isValid) {
        // Redirect to dashboard
        window.location.href = "index.html";
    }
});

document.getElementById("forgotForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email");
    const emailError = document.getElementById("emailError");

    emailError.style.display = "none";

    if (!email.value || !email.value.includes("@")) {
        emailError.style.display = "block";
    } else {
        // Redirect or show a success message
        alert("Password reset instructions have been sent.");
        window.location.href = "index.html"; // or confirmation page
    }
});