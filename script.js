// Tahun footer otomatis mengikuti tahun saat website dibuka.
document.getElementById("currentYear").textContent =
  new Date().getFullYear();


// MENAMPILKAN FOTO PROFIL
const profileUpload = document.getElementById("profileUpload");
const profilePreview = document.getElementById("profilePreview");
const profilePlaceholder = document.getElementById("profilePlaceholder");

profileUpload.addEventListener("change", function (event) {

  const selectedFile = event.target.files[0];

  if (!selectedFile) return;

  if (!selectedFile.type.startsWith("image/")) {
    alert("Silakan pilih file berupa gambar.");
    profileUpload.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = function (loadEvent) {
    profilePreview.src = loadEvent.target.result;
    profilePreview.hidden = false;
    profilePlaceholder.hidden = true;
  };

  reader.readAsDataURL(selectedFile);
});


// NAVIGASI AKTIF MENGIKUTI SECTION
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", function () {

  let currentSection = "home";

  sections.forEach(function (section) {

    const sectionTop = section.offsetTop - 130;

    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }

  });

  navLinks.forEach(function (link) {

    link.classList.toggle(
      "active",
      link.getAttribute("href") === "#" + currentSection
    );

  });

});


// FORM KONTAK
// Ganti email contoh dengan email aktif milikmu.
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

const portfolioEmail = "nisag@gmail.com";

contactForm.addEventListener("submit", function (event) {

  event.preventDefault();

  const name = document.getElementById("visitorName").value.trim();
  const email = document.getElementById("visitorEmail").value.trim();
  const message = document.getElementById("visitorMessage").value.trim();

  const subject = encodeURIComponent("Pesan dari website portfolio");

  const body = encodeURIComponent(
    "Nama: " + name +
    "\nEmail: " + email +
    "\n\nPesan:\n" + message
  );

  formMessage.textContent =
    "Aplikasi email akan dibuka. Pastikan alamat email tujuan sudah diganti di file script.js.";

  window.location.href =
    "mailto:" + portfolioEmail +
    "?subject=" + subject +
    "&body=" + body;

});


// MENUTUP MENU NAVIGASI PADA HP
document.querySelectorAll(".navbar-nav .nav-link").forEach(function (link) {

  link.addEventListener("click", function () {

    const menu = document.getElementById("mainNav");

    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }

  });

});