/**
 * Windchasers Yacht Club — Mobile Navigation & Interactive Behaviors
 */
document.addEventListener('DOMContentLoaded', () => {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mainNav = document.getElementById('main-nav');
  const drawerOverlay = document.getElementById('drawer-overlay');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const navLinks = document.querySelectorAll('.nav__link, .drawer__cta-btn');

  function openDrawer() {
    hamburgerBtn?.setAttribute('aria-expanded', 'true');
    mainNav?.classList.add('is-open');
    drawerOverlay?.classList.add('is-open');
    document.body.classList.add('menu-open');
  }

  function closeDrawer() {
    hamburgerBtn?.setAttribute('aria-expanded', 'false');
    mainNav?.classList.remove('is-open');
    drawerOverlay?.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  }

  function toggleDrawer() {
    const isOpen = mainNav?.classList.contains('is-open');
    if (isOpen) {
      closeDrawer();
    } else {
      openDrawer();
    }
  }

  hamburgerBtn?.addEventListener('click', toggleDrawer);
  drawerCloseBtn?.addEventListener('click', closeDrawer);
  drawerOverlay?.addEventListener('click', closeDrawer);

  // Close menu when clicking navigation links
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mainNav?.classList.contains('is-open')) {
      closeDrawer();
    }
  });
});
