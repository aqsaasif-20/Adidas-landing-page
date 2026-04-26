export function initNav() {

  const lockScroll   = () => { document.body.style.overflow = 'hidden'; };
  const unlockScroll = () => { document.body.style.overflow = ''; };

  // NOTIFICATION BAR
  document.querySelectorAll('.notification-bar__close').forEach((btn) => {
    btn.addEventListener('click', () => {
      const bar = btn.closest('.notification-bar');
      if (bar) bar.style.display = 'none';
    });
  });

  // MOBILE BURGER MENU
  const menu     = document.getElementById('mobileMenu');
  const openBtn  = document.getElementById('burgerBtn');
  const closeBtn = document.getElementById('mobileCloseBtn');

  if (menu) {
    const open = () => {
      menu.classList.add('open');
      openBtn?.setAttribute('aria-expanded', 'true');
      lockScroll();
    };
    const close = () => {
      menu.classList.remove('open');
      openBtn?.setAttribute('aria-expanded', 'false');
      unlockScroll();
    };

    openBtn  && openBtn.addEventListener('click', open);
    closeBtn && closeBtn.addEventListener('click', close);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('open')) close();
    });

    menu.querySelectorAll('.mobile-menu__links a').forEach((link) => {
      link.addEventListener('click', close);
    });
  }

  // NAV ACTIVE LINK
  const navItems = document.querySelectorAll('.nav-main__links li');
  navItems.forEach((li) => {
    li.addEventListener('click', () => {
      navItems.forEach((item) => item.classList.remove('active'));
      li.classList.add('active');
    });
  });

  // SEARCH

  // Map of keywords → section IDs
  const SEARCH_MAP = [
    { keywords: ['home', 'hero', 'bands', 'adidas', 'track', 'our tracks'], target: 'heroSection' },
    { keywords: ['event', 'events', 'find events', 'show', 'race', 'championship'], target: 'eventsSection' },
    { keywords: ['gallery', 'photo', 'shop', 'track map', 'map'], target: 'gallerySection' },
    { keywords: ['contact', 'touch', 'message', 'about', 'about us', 'email', 'footer'], target: 'contactSection' },
  ];

  function resolveSearch(query) {
    const q = query.toLowerCase().trim();
    if (!q) return null;
    for (const entry of SEARCH_MAP) {
      if (entry.keywords.some((kw) => q.includes(kw) || kw.includes(q))) {
        return entry.target;
      }
    }
    return null; 
  }

  function doSearch(query, noResultEl) {
    const targetId = resolveSearch(query);
    if (targetId) {
      // Hide any previous no-result message
      if (noResultEl) noResultEl.hidden = true;
      const section = document.getElementById(targetId);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      // Show no-result message
      if (noResultEl) {
        noResultEl.hidden = false;
        setTimeout(() => { noResultEl.hidden = true; }, 3000);
      }
    }
  }

  // Desktop search
  const searchInput = document.getElementById('searchInput');
  const searchNoResult = document.getElementById('searchNoResult');

  if (searchInput) {
    // Hide no-result when user starts typing again
    searchInput.addEventListener('input', () => {
      if (searchNoResult) searchNoResult.hidden = true;
    });

    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        doSearch(searchInput.value, searchNoResult);
        searchInput.blur();
      }
    });

    const searchWrapper = searchInput.closest('.nav-main__search');
    if (searchWrapper) {
      searchWrapper.querySelector('img')?.addEventListener('click', () => {
        doSearch(searchInput.value, searchNoResult);
      });
    }
  }

  // Mobile search
  const mobileSearchInput = document.getElementById('mobileSearchInput');
  if (mobileSearchInput) {
    mobileSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        doSearch(mobileSearchInput.value, null);
        // Close mobile menu after redirect
        menu?.classList.remove('open');
        unlockScroll();
        mobileSearchInput.blur();
      }
    });
  }
}