document.addEventListener("DOMContentLoaded", function () {
  // ==========================================
  // 1. LOADING SCREEN LOGIC
  // ==========================================
  const loadingScreen = document.getElementById("loading-screen");

  if (loadingScreen) {
    loadingScreen.style.display = "flex";
    loadingScreen.style.opacity = "1";

    setTimeout(function () {
      loadingScreen.classList.add("fade-out");

      setTimeout(function () {
        loadingScreen.style.display = "none";
      }, 800);
    }, 2000);
  }

  // ==========================================
  // 2. MOBILE MENU LOGIC
  // ==========================================
  const menuBtn = document.getElementById("menu-btn");
  const closeBtn = document.getElementById("close-menu");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", function () {
      mobileMenu.classList.add("show-menu");
    });
  }

  if (closeBtn && mobileMenu) {
    closeBtn.addEventListener("click", function () {
      mobileMenu.classList.remove("show-menu");
    });
  }

  // Auto-close mobile menu when a link inside it is clicked
  if (mobileMenu) {
    const mobileLinks = mobileMenu.querySelectorAll("a");
    mobileLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        mobileMenu.classList.remove("show-menu");
      });
    });
  }
});
// ==========================================
  // 3. DESKTOP NAV ACTIVE LINK ON CLICK & SCROLL
  // ==========================================
  const navLinks = document.querySelectorAll(".desktop-nav .nav-links a");
  const sections = document.querySelectorAll("section[id]");

  function setActiveNavLink(id) {
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + id);
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      const targetId = this.getAttribute("href").replace("#", "");
      setActiveNavLink(targetId);
    });
  });

  window.addEventListener("scroll", function () {
    const scrollPos = window.scrollY + 140;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        setActiveNavLink(id);
      }
    });
  });
