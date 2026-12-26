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
});
