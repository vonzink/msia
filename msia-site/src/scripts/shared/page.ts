import { fillWindowWidth } from './full-width';

/**
 * Runs a page's setup when its markup is in the document.
 * `page` matches data-page on the .msia wrapper, so a script never touches another page's block.
 */
export function onPage(page: string, setup: (root: HTMLElement) => void): void {
  const find = (): HTMLElement | null => document.querySelector<HTMLElement>(`.msia[data-page="${page}"]`);

  // The script comes after the markup in the block, so the wrapper is already here.
  // Stretch it now, before the first paint, and not only when the whole document is ready.
  const early = find();
  if (early) fillWindowWidth(early);

  const start = (): void => {
    const root = find();
    if (!root) return;
    fillWindowWidth(root);
    const year = root.querySelector('[data-year]');
    if (year) year.textContent = String(new Date().getFullYear());
    setup(root);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
}
