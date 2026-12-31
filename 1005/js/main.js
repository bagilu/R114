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

// 第四章閱讀音樂按鈕控制
document.addEventListener("DOMContentLoaded", () => {
  const ch4Audio = document.getElementById("ch4Audio");
  const ch4MusicBtn = document.getElementById("ch4MusicBtn");
  const ch4MusicHint = document.getElementById("ch4MusicHint");

  if (ch4Audio && ch4MusicBtn) {
    ch4MusicBtn.addEventListener("click", () => {
      if (ch4Audio.paused) {
        ch4Audio.play().then(() => {
          ch4MusicBtn.classList.add("playing");
          ch4MusicBtn.textContent = "❚❚ 暫停閱讀音樂";
          if (ch4MusicHint) ch4MusicHint.textContent = "音樂播放中（捲動頁面不會停止）";
        }).catch(() => {
          if (ch4MusicHint) ch4MusicHint.textContent = "請再點擊一次以啟動音樂播放";
        });
      } else {
        ch4Audio.pause();
        ch4MusicBtn.classList.remove("playing");
        ch4MusicBtn.textContent = "▶ 按下閱讀音樂鈕";
        if (ch4MusicHint) ch4MusicHint.textContent = "已暫停，可隨時繼續播放";
      }
    });

    ch4Audio.addEventListener("ended", () => {
      ch4MusicBtn.classList.remove("playing");
      ch4MusicBtn.textContent = "▶ 重新播放閱讀音樂";
      if (ch4MusicHint) ch4MusicHint.textContent = "音樂已播放完畢";
    });
  }
});
