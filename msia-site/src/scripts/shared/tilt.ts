/**
 * Cards marked data-tilt lean toward the pointer, and the picture inside shifts a little.
 * The CSS for it is .msia-tilt in styles/depth.css. Does nothing on touch screens or when
 * the visitor asked for reduced motion.
 */
export function enableTilt(root: HTMLElement): void {
  if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;

  let last: HTMLElement | null = null;

  // x and y run from -0.5 to 0.5 across the card; 0 is the centre.
  const lean = (card: HTMLElement, x: number, y: number): void => {
    card.style.setProperty('--rx', `${-y * 5}deg`);
    card.style.setProperty('--ry', `${x * 6}deg`);
    card.style.setProperty('--px', `${-x * 12}px`);
    card.style.setProperty('--py', `${-y * 8}px`);
  };

  root.addEventListener(
    'pointermove',
    (event) => {
      const card = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-tilt]') : null;
      if (last && last !== card) lean(last, 0, 0);
      last = card;
      if (!card) return;
      const box = card.getBoundingClientRect();
      lean(card, (event.clientX - box.left) / box.width - 0.5, (event.clientY - box.top) / box.height - 0.5);
    },
    { passive: true }
  );
  root.addEventListener('pointerleave', () => {
    if (last) lean(last, 0, 0);
    last = null;
  });
}
