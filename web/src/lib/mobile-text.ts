import { getActiveHomeSection, onHomeActiveSectionChange } from './home-active-section';

/*
 * Per-project text colour over the photos on phones (Sanity "Mobile text colour").
 * Sections and project pages carry it as data-mobile-text; this mirrors the one that
 * is currently under the fixed header onto <html>, so the header and the home section
 * numbers follow it too. CSS only uses it on mobile.
 */

const HEADER_CLEARANCE = 60;

function applyToPage(color?: string | null) {
  const root = document.documentElement;
  if (color === 'white' || color === 'black') root.dataset.mobileText = color;
  else delete root.dataset.mobileText;
}

function trackHome() {
  const update = (section: HTMLElement | null) => applyToPage(section?.dataset.mobileText);
  update(getActiveHomeSection());
  return onHomeActiveSectionChange(update);
}

/** The colour applies while the photos are under the header and the info panel is closed. */
function trackProject(hero: HTMLElement) {
  const update = () => {
    const overPhoto =
      !hero.classList.contains('is-info-open') &&
      hero.getBoundingClientRect().bottom > HEADER_CLEARANCE;
    applyToPage(overPhoto ? hero.dataset.mobileText : null);
  };

  const classes = new MutationObserver(update);
  classes.observe(hero, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();

  return () => {
    classes.disconnect();
    window.removeEventListener('scroll', update);
    window.removeEventListener('resize', update);
  };
}

function initMobileText() {
  if (document.querySelector('[data-home-section]')) return trackHome();

  const hero = document.querySelector<HTMLElement>('[data-entry-detail][data-mobile-text]');
  if (hero) return trackProject(hero);

  applyToPage(null);
  return () => {};
}

export function initMobileTextState() {
  let cleanup: (() => void) | undefined;

  const run = () => {
    cleanup?.();
    cleanup = initMobileText();
  };

  run();
  document.addEventListener('astro:page-load', run);
}
