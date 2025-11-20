/* script.js — add interactivity: theme toggle, mobile nav, filtering, modal, form validation */
(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectsGrid = document.getElementById('projectsGrid');
  const detailsBtns = document.querySelectorAll('.details-btn');
  const modal = document.getElementById('modal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalClose = document.getElementById('modalClose');
  const modalClose2 = document.getElementById('modalClose2');
  const yearSpan = document.getElementById('year');
  const copyEmailBtn = document.getElementById('copyEmail');
  const contactForm = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');

  // Populate year
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Theme: persist in localStorage
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') document.documentElement.classList.add('light');

  themeToggle && themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('light');
    const isLight = document.documentElement.classList.contains('light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });

  // Mobile nav toggle
  navToggle && navToggle.addEventListener('click', () => {
    const visible = nav.style.display === 'flex';
    nav.style.display = visible ? '' : 'flex';
    nav.style.flexDirection = visible ? '' : 'column';
  });

  // Simple filtering
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      const cards = projectsGrid.querySelectorAll('.project-card');
      cards.forEach(card => {
        const type = card.dataset.type || '';
        if (filter === 'all' || type === filter) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Modal for project details
  detailsBtns.forEach(b => {
    b.addEventListener('click', (e) => {
      const t = e.currentTarget;
      const title = t.dataset.title || 'Project';
      const desc = t.dataset.desc || '';
      modalTitle.textContent = title;
      modalDesc.textContent = desc;
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    modalTitle.textContent = '';
    modalDesc.textContent = '';
  }
  modalClose && modalClose.addEventListener('click', closeModal);
  modalClose2 && modalClose2.addEventListener('click', closeModal);
  modal && modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Copy email
  copyEmailBtn && copyEmailBtn.addEventListener('click', async () => {
    const email = 'hello@jayesg.com';
    try {
      await navigator.clipboard.writeText(email);
      alert('Email copied: ' + email);
    } catch (err) {
      // fallback prompt
      window.prompt('Copy this email', email);
    }
  });

  // Basic contact form validation (front-end)
  contactForm && contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(contactForm);
    const name = (data.get('name') || '').trim();
    const email = (data.get('email') || '').trim();
    const message = (data.get('message') || '').trim();

    // simple validation
    if (!name || !email || !message) {
      formMsg.textContent = 'Please fill all the fields.';
      formMsg.style.color = '';
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      formMsg.textContent = 'Please enter a valid email.';
      return;
    }

    // In production you would send data to your server or email service.
    // Here we reset form and show success message.
    contactForm.reset();
    formMsg.textContent = 'Thanks! Your message has been noted (demo).';
    formMsg.style.color = '';
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const hash = this.getAttribute('href');
      if (hash.length > 1) {
        e.preventDefault();
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Accessibility: close modal with Esc
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

})();
