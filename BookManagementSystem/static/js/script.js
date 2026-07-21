// =============================================================
// College Library - Book Management System
// Main JavaScript
// =============================================================

document.addEventListener('DOMContentLoaded', function () {
    var toggleBtn = document.getElementById('sidebarToggle');
    var sidebar = document.getElementById('sidebar');
    var mainContent = document.querySelector('.main-content');

    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', function () {
            var isMobile = window.innerWidth <= 900;
            if (isMobile) {
                sidebar.classList.toggle('show');
            } else {
                sidebar.classList.toggle('collapsed');
                if (mainContent) {
                    mainContent.classList.toggle('expanded');
                }
            }
        });
    }

    // Auto-dismiss alert messages after 5 seconds
    var alerts = document.querySelectorAll('.alert');
    alerts.forEach(function (alertEl) {
        setTimeout(function () {
            var closeBtn = alertEl.querySelector('.btn-close');
            if (closeBtn) {
                closeBtn.click();
            } else {
                alertEl.style.display = 'none';
            }
        }, 5000);
    });

    // Basic client-side form validation styling (Bootstrap)
    var forms = document.querySelectorAll('form[novalidate]');
    forms.forEach(function (form) {
        form.addEventListener('submit', function (event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        });
    });
});
