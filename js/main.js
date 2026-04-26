import { initSlider } from './slider.js';
import { initModal }  from './modal.js';
import { initNav }    from './nav.js';
import { initForm }   from './form.js';

document.addEventListener('DOMContentLoaded', () => {
  initSlider();
  initModal();
  initNav();
  initForm();
});