const TOGGLE_SELECTOR = '[data-entry-info-toggle]';
const HERO_SELECTOR = '[data-entry-detail]';
const MOBILE_MQ = '(max-width: 820px)';

function isMobileViewport() {
  return window.matchMedia(MOBILE_MQ).matches;
}

function setInfoOpen(hero: HTMLElement, open: boolean) {
  hero.classList.toggle('is-info-open', open);

  const toggle = hero.querySelector<HTMLButtonElement>(TOGGLE_SELECTOR);
  const sign = hero.querySelector<HTMLElement>('[data-entry-info-toggle-sign]');

  if (toggle) {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (sign) {
    sign.textContent = open ? '( - )' : '( + )';
  }
}

/** Marks the scrolling info area while content is hidden below, so CSS can fade its bottom edge. */
function trackHiddenContent(hero: HTMLElement) {
  const area = hero.querySelector<HTMLElement>('.project-technical');
  const content = area?.firstElementChild;
  if (!area || !content) return () => {};

  const update = () => {
    const hidden = area.scrollHeight - area.scrollTop - area.clientHeight > 4;
    area.classList.toggle('has-more-below', hidden);
  };

  const observer = new ResizeObserver(update);
  observer.observe(area);
  observer.observe(content);
  area.addEventListener('scroll', update, { passive: true });
  update();

  return () => {
    observer.disconnect();
    area.removeEventListener('scroll', update);
  };
}

export function initEntryInfo() {
  const hero = document.querySelector<HTMLElement>(HERO_SELECTOR);

  if (!hero) {
    return () => {};
  }

  const toggle = hero.querySelector<HTMLButtonElement>(TOGGLE_SELECTOR);

  if (!toggle) {
    return () => {};
  }

  const mediaQuery = window.matchMedia(MOBILE_MQ);

  const onToggle = () => {
    if (!isMobileViewport()) {
      return;
    }

    setInfoOpen(hero, !hero.classList.contains('is-info-open'));
  };

  const onViewportChange = () => {
    if (!mediaQuery.matches) {
      setInfoOpen(hero, false);
    }
  };

  toggle.addEventListener('click', onToggle);
  mediaQuery.addEventListener('change', onViewportChange);

  setInfoOpen(hero, false);
  const stopTracking = trackHiddenContent(hero);

  return () => {
    stopTracking();
    toggle.removeEventListener('click', onToggle);
    mediaQuery.removeEventListener('change', onViewportChange);
  };
}

export function initEntryInfoState() {
  let cleanup: (() => void) | undefined;

  const run = () => {
    cleanup?.();
    cleanup = initEntryInfo();
  };

  run();
  document.addEventListener('astro:page-load', run);
}
