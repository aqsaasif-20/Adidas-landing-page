export function initModal() {

  const YOUTUBE_VIDEO_ID = 'OyE0tHuVT5g';

  const lockScroll   = () => { document.body.style.overflow = 'hidden'; };
  const unlockScroll = () => { document.body.style.overflow = ''; };

  const videoModal   = document.getElementById('videoModal');
  const youtubeFrame = document.getElementById('youtubeFrame');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalClose   = document.getElementById('modalClose');
  const playBtn      = document.getElementById('playBtn');

  function openVideoModal() {
    if (!videoModal) return;
    youtubeFrame.src = `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0`;
    videoModal.classList.add('open');
    lockScroll();
  }

  function closeVideoModal() {
    if (!videoModal) return;
    videoModal.classList.remove('open');
    youtubeFrame.src = '';
    unlockScroll();
  }

  playBtn && playBtn.addEventListener('click', openVideoModal);
  modalClose && modalClose.addEventListener('click', closeVideoModal);
  modalOverlay && modalOverlay.addEventListener('click', closeVideoModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && videoModal?.classList.contains('open')) closeVideoModal();
  });
}