// Inisialisasi Animasi AOS dengan fungsi deteksi lebar layar
AOS.init({
  once: true,
  disable: function () {
    return window.innerWidth < 768;
  },
});

// JQUERY Logic
$(document).ready(function () {
  // Hamburger Menu untuk Mobile
  $("#menu-btn").on("click", function () {
    $("#mobile-menu").toggleClass("hidden");
    $(this).find("i").toggleClass("bi-list bi-x");
  });

  // Tutup mobile menu otomatis saat salah satu link diklik
  $("#mobile-menu a").on("click", function () {
    $("#mobile-menu").addClass("hidden");
    $("#menu-btn").find("i").addClass("bi-list").removeClass("bi-x");
  });

  // Efek Navbar Mengecil saat di-scroll kebawah
  $(window).on("scroll", function () {
    if ($(window).scrollTop() > 50) {
      $("nav")
        .addClass("shadow-md bg-white")
        .removeClass("bg-white/90 shadow-sm");
    } else {
      $("nav")
        .addClass("shadow-sm bg-white/90")
        .removeClass("shadow-md bg-white");
    }
  });
});
