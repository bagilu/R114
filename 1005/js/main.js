document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menuBtn");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");
  const tocLinks = document.querySelectorAll(".toc-link");
  const sections = document.querySelectorAll(".chapter-section");
  const backToTop = document.getElementById("backToTop");

  function toggleMenu(open) {
    sidebar.classList.toggle("open", open);
    overlay.classList.toggle("active", open);
  }

  if (menuBtn) menuBtn.addEventListener("click", () => toggleMenu(!sidebar.classList.contains("open")));
  if (overlay) overlay.addEventListener("click", () => toggleMenu(false));
  tocLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 900) toggleMenu(false);
    });
  });

  // 捲動自動高亮目錄 & 回到頂部按鈕
  window.addEventListener("scroll", () => {
    if (backToTop) backToTop.classList.toggle("show", window.scrollY > 360);
    let current = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.getAttribute("id");
    });
    if (current) {
      tocLinks.forEach((l) => {
        l.classList.toggle("active", l.getAttribute("href") === `#${current}`);
      });
    }
  });

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 插圖點擊燈箱放大
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  document.querySelectorAll(".illustration-box img").forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      const cap = img.closest("figure").querySelector("figcaption");
      lightboxCaption.textContent = cap ? cap.textContent : img.alt;
      lightbox.classList.add("open");
    });
  });

  function closeLightbox() { lightbox.classList.remove("open"); }
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
  });
});
