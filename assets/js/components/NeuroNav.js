class NeuroNav {
  constructor() {
    this.header = document.getElementById('header');
    this.nav = document.getElementById('mainNav');
    this.toggle = document.getElementById('menuToggle');
    this.closeBtn = document.getElementById('navClose');
    if (!this.header || !this.nav || !this.toggle || !this.closeBtn) return;
    this.navLinks = this.nav.querySelectorAll('a');
    this.overlay = this.createOverlay();
    this.init();
  }
  createOverlay() {
    const el = document.createElement('div');
    el.className = 'nav-overlay';
    el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);
    return el;
  }
  init() {
    this.toggle.addEventListener('click', () => this.toggleMenu());
    this.closeBtn.addEventListener('click', () => this.closeMenu());
    this.overlay.addEventListener('click', () => this.closeMenu());
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.nav.classList.contains('open')) { this.closeMenu(); this.toggle.focus(); }
    });
    this.navLinks.forEach(link => {
      link.addEventListener('click', () => this.closeMenu());
    });
    this.initScrollState();
    this.initActiveSection();
  }
  initScrollState() {
    const onScroll = () => {
      const scrolled = window.scrollY > 40;
      this.header.classList.toggle('is-scrolled', scrolled);
      this.header.classList.toggle('scrolled', scrolled);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  initActiveSection() {
    const links = Array.from(this.nav.querySelectorAll('a[href^="#"]')).filter(a =>
      a.getAttribute('href').length > 1 && !a.classList.contains('nav-logo') && !a.classList.contains('nav-cta-btn')
    );
    const sections = links
      .map(a => document.getElementById(a.getAttribute('href').slice(1)))
      .filter(Boolean);
    if (!sections.length) return;
    const setActive = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let current = sections[0];
      sections.forEach(sec => { if (sec.offsetTop <= y) current = sec; });
      links.forEach(a => {
        if (a.getAttribute('href') === '#' + current.id) { a.setAttribute('aria-current', 'true'); }
        else { a.removeAttribute('aria-current'); }
      });
    };
    window.addEventListener('scroll', setActive, { passive: true });
    window.addEventListener('resize', setActive);
    setActive();
  }
  toggleMenu() {
    const isOpen = this.nav.classList.toggle('open');
    this.toggle.classList.toggle('active');
    this.toggle.setAttribute('aria-expanded', isOpen);
    this.overlay.classList.toggle('active');
    this.header.classList.toggle('menu-open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
    if (isOpen) { this.closeBtn.focus(); } else { this.toggle.focus(); }
  }
  closeMenu() {
    this.nav.classList.remove('open');
    this.toggle.classList.remove('active');
    this.toggle.setAttribute('aria-expanded', 'false');
    this.overlay.classList.remove('active');
    this.header.classList.remove('menu-open');
    document.body.style.overflow = '';
  }
}
