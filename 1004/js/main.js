document.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.getElementById('sidebar');
  const menuBtn = document.getElementById('menuBtn');
  const overlay = document.getElementById('overlay');
  const tocLinks = document.querySelectorAll('.toc-link');
  const sections = document.querySelectorAll('.chapter-section');
  const backToTop = document.getElementById('backToTop');

  const toggleMenu = (open) => {
    sidebar.classList.toggle('open', open);
    overlay.classList.toggle('open', open);
  };
  if (menuBtn) menuBtn.addEventListener('click', () => toggleMenu(!sidebar.classList.contains('open')));
  if (overlay) overlay.addEventListener('click', () => toggleMenu(false));
  tocLinks.forEach(link => link.addEventListener('click', () => toggleMenu(false)));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        tocLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
      }
    });
  }, { root: null, rootMargin: '-15% 0px -70% 0px', threshold: 0 });
  sections.forEach(sec => observer.observe(sec));

  window.addEventListener('scroll', () => backToTop.classList.toggle('show', window.scrollY > 400));
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  document.querySelectorAll('.illustration-box img').forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      const figcap = img.closest('figure').querySelector('figcaption');
      lightboxCaption.textContent = figcap ? figcap.textContent : img.alt;
      lightbox.classList.add('open');
    });
  });
  const closeLightbox = () => lightbox.classList.remove('open');
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  // 高中生版 第四章閱讀音樂按鈕控制
  const musicBtn = document.getElementById('hsCh04MusicBtn');
  const musicIcon = document.getElementById('hsCh04MusicIcon');
  const musicLabel = document.getElementById('hsCh04MusicLabel');
  const ch04Audio = document.getElementById('hsCh04Audio');

  if (musicBtn && ch04Audio) {
    musicBtn.addEventListener('click', () => {
      if (ch04Audio.paused) {
        ch04Audio.play().then(() => {
          musicBtn.classList.add('playing');
          musicBtn.setAttribute('aria-pressed', 'true');
          musicIcon.textContent = '⏸';
          musicLabel.textContent = '暫停閱讀音樂';
        }).catch(() => {
          musicLabel.textContent = '無法自動播放，請再按一次';
        });
      } else {
        ch04Audio.pause();
        musicBtn.classList.remove('playing');
        musicBtn.setAttribute('aria-pressed', 'false');
        musicIcon.textContent = '▶';
        musicLabel.textContent = '按下閱讀音樂鈕';
      }
    });

    ch04Audio.addEventListener('ended', () => {
      musicBtn.classList.remove('playing');
      musicBtn.setAttribute('aria-pressed', 'false');
      musicIcon.textContent = '▶';
      musicLabel.textContent = '重新播放閱讀音樂';
    });
  }
});
