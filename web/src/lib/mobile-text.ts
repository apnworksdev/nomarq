import { getActiveHomeSection, onHomeActiveSectionChange } from './home-active-section';

/*
 * Per-project text colour over the photos on phones (Sanity "Mobile text colour").
 * Home sections carry it as data-mobile-text; this mirrors the active one onto <html>
 * so the fixed section numbers follow it too. The header keeps its automatic colour.
 * CSS only uses it on mobile.
 */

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

function initMobileText() {
  if (document.querySelector('[data-home-section]')) return trackHome();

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
