// ===============================
// MOBILE NAVBAR - CITRA PAINT
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    const menuBtn = document.querySelector(".menu-toggle");
    const mobileMenu = document.querySelector(".mobile-menu");
    const overlay = document.querySelector(".menu-overlay");

    // Cek apakah semua elemen ada
    if (!menuBtn || !mobileMenu || !overlay) {
        console.error("Navbar belum lengkap.", {
            menuBtn,
            mobileMenu,
            overlay
        });
        return;
    }

    // Buka / Tutup menu
    menuBtn.addEventListener("click", () => {

        mobileMenu.classList.toggle("active");
        overlay.classList.toggle("active");

    });

    // Fungsi tutup menu
    function closeMenu() {

        mobileMenu.classList.remove("active");
        overlay.classList.remove("active");

    }

    // Klik overlay
    overlay.addEventListener("click", closeMenu);

    // Klik menu
    document.querySelectorAll(".mobile-menu a").forEach(link => {

        link.addEventListener("click", () => {

            closeMenu();

        });

    });

});