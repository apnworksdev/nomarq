/**
 * Switching language loads the same page in the other locale, so keep the
 * reader where they were instead of jumping to the top.
 *
 * The ClientRouter scrolls to the top while swapping the page, then fires
 * `astro:after-swap` before the new page paints. Restoring there avoids a flash.
 */

const SWITCHER_SELECTOR = '[data-locale-switcher]';

const normalizePath = (path: string) => path.replace(/\/+$/, '') || '/';

let pending: { href: string; scrollX: number; scrollY: number } | null = null;

function onClick(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const link = (event.target as Element | null)?.closest<HTMLAnchorElement>(SWITCHER_SELECTOR);
  if (!link || link.getAttribute('aria-current') === 'true') {
    pending = null;
    return;
  }

  // The open mobile menu pins the body with `top: -<scroll>px`, so window.scrollY reads 0.
  const lockedTop = document.body.style.position === 'fixed' ? document.body.style.top : '';

  pending = {
    href: normalizePath(new URL(link.href, location.href).pathname),
    scrollX: window.scrollX,
    scrollY: lockedTop ? -parseFloat(lockedTop) || 0 : window.scrollY,
  };
}

function restore() {
  if (!pending) return;

  const target = pending;
  pending = null;

  if (normalizePath(location.pathname) !== target.href) return;

  window.scrollTo({ left: target.scrollX, top: target.scrollY, behavior: 'instant' });
}

export function initLocaleSwitchScroll() {
  // Capture phase, so the position is read before any other click handler scrolls.
  document.addEventListener('click', onClick, { capture: true });
  document.addEventListener('astro:after-swap', restore);
}
