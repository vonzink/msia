/**
 * GoHighLevel puts a code element inside a column with a fixed maximum width (about 1170px).
 * The design goes from edge to edge, so this stretches the page block to the full window width.
 * It changes nothing when the block is already as wide as the window.
 */
const stretched = new WeakSet<HTMLElement>();

export function fillWindowWidth(root: HTMLElement): void {
  if (stretched.has(root)) return;
  stretched.add(root);

  const fit = (): void => {
    // Measure the place the host page gave the block, without our own correction.
    root.style.marginLeft = '';
    root.style.width = '';
    const left = root.getBoundingClientRect().left + window.scrollX;
    // clientWidth leaves out a vertical scrollbar, so the block never causes a sideways scroll.
    const full = document.documentElement.clientWidth;
    if (Math.abs(left) < 0.5 && Math.abs(root.offsetWidth - full) < 0.5) return;
    root.style.marginLeft = `${-left}px`;
    root.style.width = `${full}px`;
  };

  fit();
  // The document changes size on a window resize and when a scrollbar comes or goes.
  new ResizeObserver(fit).observe(document.documentElement);
}
