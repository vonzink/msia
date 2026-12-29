/**
 * Runs a page's setup when its markup is in the document.
 * `page` matches data-page on the .msia wrapper, so a script never touches another page's block.
 */
export function onPage(page: string, setup: (root: HTMLElement) => void): void {
  const start = (): void => {
    const root = document.querySelector<HTMLElement>(`.msia[data-page="${page}"]`);
    if (!root) return;
    const year = root.querySelector('[data-year]');
    if (year) year.textContent = String(new Date().getFullYear());
    setup(root);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
}
