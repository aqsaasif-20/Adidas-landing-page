document.addEventListener('DOMContentLoaded', () => {

  const BREAKPOINTS = {
    mobile: 767,
    tablet: 1024,
  };

  const GALLERY_VISIBLE = {
    mobile: 1,
    tablet: 3,
    desktop: 4,
  };

  const SUBMIT_RESET_DELAY = 3000; 
  const ERROR_RESET_DELAY  = 2500; 

  const getEl = (id) => document.getElementById(id);

  const onClick = (el, fn) => el && el.addEventListener('click', fn);

  const lockScroll   = () => { document.body.style.overflow = 'hidden'; };
  const unlockScroll = () => { document.body.style.overflow = ''; };

      // NOTIFICATION BAR
  document.querySelectorAll('.notification-bar__close').forEach((btn) => {
    btn.addEventListener('click', () => {
      const bar = btn.closest('.notification-bar');
      if (bar) bar.style.display = 'none';
    });
  });

    //  HERO SLIDER
  const heroSlider = (() => {
    const prevBtn = getEl('heroPrev');
    const nextBtn = getEl('heroNext');
    const dots    = document.querySelectorAll('.hero__dots .dot');
    const total   = dots.length;
    let current   = 0;

    const setActive = (index) => {
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
        dot.setAttribute('aria-selected', i === index);
      });
      current = index;
    };

    onClick(prevBtn, () => setActive((current - 1 + total) % total));
    onClick(nextBtn, () => setActive((current + 1) % total));

    dots.forEach((dot, i) => dot.addEventListener('click', () => setActive(i)));
  })();

    //  VIDEO MODAL
  const videoModal = (() => {
    const modal   = getEl('videoModal');
    const overlay = getEl('modalOverlay');
    const closeBtn = getEl('modalClose');
    const playBtn  = getEl('playBtn');
    const videoEl  = modal?.querySelector('video') ?? null;

    if (!modal) return;

    const open = () => {
      modal.classList.add('open');
      modal.removeAttribute('hidden');
      lockScroll();
      videoEl?.play().catch(() => {});
    };

    const close = () => {
      modal.classList.remove('open');
      modal.setAttribute('hidden', '');
      unlockScroll();
      if (videoEl) {
        videoEl.pause();
        videoEl.currentTime = 0;
      }
    };

    onClick(playBtn,  open);
    onClick(closeBtn, close);
    onClick(overlay,  close);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) close();
    });
  })();

  // GALLERY SLIDER
  const gallerySlider = (() => {
    const track   = getEl('galleryTrack');
    const prevBtn = getEl('galleryPrev');
    const nextBtn = getEl('galleryNext');
    const dots    = document.querySelectorAll('.gallery__dots .dot');

    if (!track) return;

    const items   = track.querySelectorAll('.gallery__item');
    let current   = 0;

    const getVisibleCount = () => {
      const w = window.innerWidth;
      if (w <= BREAKPOINTS.mobile) return GALLERY_VISIBLE.mobile;
      if (w <= BREAKPOINTS.tablet) return GALLERY_VISIBLE.tablet;
      return GALLERY_VISIBLE.desktop;
    };

    const getSlideWidth = () => {
      const wrapper = track.closest('.gallery__track-wrapper');
      return wrapper ? wrapper.offsetWidth / getVisibleCount() : 0;
    };

    const getMaxIndex = () => Math.max(0, items.length - getVisibleCount());

    const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

    const setItemWidths = () => {
      const width = getSlideWidth();
      items.forEach((item) => { item.style.minWidth = `${width}px`; });
    };

    const update = () => {
      current = clamp(current, 0, getMaxIndex());
      track.style.transform = `translateX(-${current * getSlideWidth()}px)`;

      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === current);
        dot.setAttribute('aria-selected', i === current);
      });

      if (prevBtn) prevBtn.style.opacity = current === 0 ? '0.3' : '1';
      if (nextBtn) nextBtn.style.opacity = current >= getMaxIndex() ? '0.3' : '1';
    };

    const init = () => {
      current = 0;
      setItemWidths();
      update();
    };

    onClick(prevBtn, () => { if (current > 0) { current--; update(); } });
    onClick(nextBtn, () => { if (current < getMaxIndex()) { current++; update(); } });

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => { current = clamp(i, 0, getMaxIndex()); update(); });
    });

    window.addEventListener('resize', init);
    init();
  })();

    //  MOBILE BURGER MENU
  const mobileMenu = (() => {
    const menu     = getEl('mobileMenu');
    const openBtn  = getEl('burgerBtn');
    const closeBtn = getEl('mobileCloseBtn');

    if (!menu) return;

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

    onClick(openBtn,  open);
    onClick(closeBtn, close);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('open')) close();
    });

    // Close menu when a nav link is tapped
    menu.querySelectorAll('.mobile-menu__links a').forEach((link) => {
      link.addEventListener('click', close);
    });
  })();

    //  NAV ACTIVE LINK
  const navItems = document.querySelectorAll('.nav-main__links li');
  navItems.forEach((li) => {
    li.addEventListener('click', () => {
      navItems.forEach((item) => item.classList.remove('active'));
      li.classList.add('active');
    });
  });

    //  CONTACT FORM
  const contactForm = (() => {
    const form      = document.querySelector('.contact-form');
    const submitBtn = form?.querySelector('.submit-btn');

    if (!form || !submitBtn) return;

    const setButtonState = (text, color, delay) => {
      submitBtn.textContent = text;
      submitBtn.style.backgroundColor = color;
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.textContent = 'SUBMIT';
        submitBtn.style.backgroundColor = '';
        submitBtn.disabled = false;
      }, delay);
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name  = form.querySelector('input[type="text"]')?.value.trim();
      const email = form.querySelector('input[type="email"]')?.value.trim();

      if (!name || !email) {
        setButtonState('PLEASE FILL REQUIRED FIELDS', '#c0392b', ERROR_RESET_DELAY);
        return;
      }

      setButtonState('SUBMITTED!', 'var(--green-light)', SUBMIT_RESET_DELAY);
    });
  })();

});