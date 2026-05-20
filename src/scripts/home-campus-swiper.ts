import Swiper from 'swiper';
import { Pagination } from 'swiper/modules';

const DESKTOP_MQ = window.matchMedia('(min-width: 900px)');

function getElements() {
  const swiperEl = document.getElementById('home-campus-swiper');
  const desktopEl = document.querySelector('.home-campus__layout--desktop');
  const slideCount = Number(swiperEl?.dataset.slideCount ?? 0);
  return { swiperEl, desktopEl, slideCount };
}

let swiper: Swiper | null = null;

function setLayouts(
  desktopEl: Element | null,
  swiperEl: HTMLElement | null,
  isDesktop: boolean,
) {
  if (desktopEl instanceof HTMLElement) {
    desktopEl.toggleAttribute('hidden', !isDesktop);
    desktopEl.setAttribute('aria-hidden', String(!isDesktop));
  }
  if (swiperEl) {
    swiperEl.toggleAttribute('hidden', isDesktop);
    swiperEl.setAttribute('aria-hidden', String(isDesktop));
  }
}

function initSwiper(swiperEl: HTMLElement, slideCount: number) {
  swiper = new Swiper(swiperEl, {
    modules: [Pagination],
    slidesPerView: 1,
    spaceBetween: 16,
    loop: slideCount > 1,
    speed: 450,
    grabCursor: true,
    pagination: {
      el: swiperEl.querySelector('.swiper-pagination'),
      clickable: true,
    },
  });
}

function destroySwiper() {
  swiper?.destroy(true, true);
  swiper = null;
}

function sync() {
  const { swiperEl, desktopEl, slideCount } = getElements();
  if (!(swiperEl instanceof HTMLElement)) return;

  const isDesktop = DESKTOP_MQ.matches;
  setLayouts(desktopEl, swiperEl, isDesktop);

  if (isDesktop) {
    destroySwiper();
  } else if (!swiper) {
    initSwiper(swiperEl, slideCount);
  }
}

function setup() {
  sync();
  DESKTOP_MQ.addEventListener('change', sync);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setup, { once: true });
} else {
  setup();
}

document.addEventListener('astro:page-load', () => {
  destroySwiper();
  sync();
});
