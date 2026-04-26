export function initSlider() {

  const BREAKPOINTS    = { mobile: 767, tablet: 1024 };
  const GALLERY_VISIBLE = { mobile: 1, tablet: 3, desktop: 4 };

  const getEl  = (id) => document.getElementById(id);
  const onClick = (el, fn) => el && el.addEventListener('click', fn);

  // ============================================================
  // HERO SLIDER
  // ============================================================
  const heroSlides = [
    {
      title: 'GET READY FOR<br/>NEW ADIDAS BANDS',
      desc:  'Adidas tracks all begin with a starting gate and end with a finish line, but everything in between varies from track to track. Because no two tracks are alike, this action sports keeps you on your toes wherever you are racing.',
      img:   'assets/images/video-thumbnail-img.png'
    },
    {
      title: 'ADIDAS RUNNING<br/>COLLECTION 2024',
      desc:  'Discover our latest running collection engineered for performance and style. From track to street, every step is designed to push your limits and redefine what is possible.',
      img:   'assets/images/video-thumbnail-img.png'
    },
    {
      title: 'JOIN THE ADIDAS<br/>MEMBERSHIP PROGRAM',
      desc:  'Membership has its perks. Joining ADIDAS means you can race at your local tracks, access exclusive gear, and connect with fellow athletes nationwide.',
      img:   'assets/images/video-thumbnail-img.png'
    },
    {
      title: 'FIND EVENTS<br/>NEAR YOU',
      desc:  'From local track days to national championships, Adidas hosts events across the country. Find your next race, register online, and compete at your best.',
      img:   'assets/images/video-thumbnail-img.png'
    }
  ];

  let heroIndex = 0;

  const heroDots  = document.querySelectorAll('.hero__dots .dot');
  const heroTitle = getEl('heroTitle');
  const heroDesc  = getEl('heroDesc');
  const heroText  = getEl('heroText');
  const heroImg   = getEl('heroImg');

  function setHeroSlide(index) {
    heroIndex = (index + heroSlides.length) % heroSlides.length;
    const slide = heroSlides[heroIndex];

    // Fade out
    heroText.classList.add('changing');
    if (heroImg) heroImg.style.opacity = '0';

    setTimeout(() => {
      if (heroTitle) heroTitle.innerHTML = slide.title;
      if (heroDesc)  heroDesc.textContent = slide.desc;
      if (heroImg)   heroImg.src = slide.img;

      // Fade in
      heroText.classList.remove('changing');
      if (heroImg) heroImg.style.opacity = '1';
    }, 350);

    heroDots.forEach((dot, i) => {
      dot.classList.toggle('active', i === heroIndex);
      dot.setAttribute('aria-selected', String(i === heroIndex));
    });
  }

  // Only change slide on manual interaction (arrows + dots)
  onClick(getEl('heroPrev'), () => setHeroSlide(heroIndex - 1));
  onClick(getEl('heroNext'), () => setHeroSlide(heroIndex + 1));

  heroDots.forEach((dot, i) => {
    dot.addEventListener('click', () => setHeroSlide(i));
    // Keyboard support
    dot.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setHeroSlide(i);
      }
    });
  });

  // ============================================================
  // GALLERY SLIDER
  // ============================================================
  const track   = getEl('galleryTrack');
  const prevBtn = getEl('galleryPrev');
  const nextBtn = getEl('galleryNext');
  const dots    = document.querySelectorAll('.gallery__dots .dot');

  if (!track) return;

  const items = track.querySelectorAll('.gallery__item');
  let current = 0;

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
      dot.setAttribute('aria-selected', String(i === current));
    });
    if (prevBtn) prevBtn.style.opacity = current === 0 ? '0.35' : '1';
    if (nextBtn) nextBtn.style.opacity = current >= getMaxIndex() ? '0.35' : '1';
  };

  const init = () => { current = 0; setItemWidths(); update(); };

  onClick(prevBtn, () => { if (current > 0) { current--; update(); } });
  onClick(nextBtn, () => { if (current < getMaxIndex()) { current++; update(); } });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { current = clamp(i, 0, getMaxIndex()); update(); });
  });

  window.addEventListener('resize', init);
  init();
}