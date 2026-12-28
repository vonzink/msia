import { onPage } from './shared/page';
import { startScene } from './shared/scene-stage';
import type { Scene, SceneState } from './shared/scene-types';

const DAY = { night: false, lift: false, view: 'center' } as const;
const FOR_SALE = { sold: true, truck: false } as const;

/** What the live property shows at each step of the timeline, in the order of the buttons. */
const STEP_SCENES: readonly Partial<SceneState>[] = [
  { ...DAY, ...FOR_SALE },
  { ...DAY, ...FOR_SALE, view: 'inside', lift: true },
  { ...DAY, ...FOR_SALE, view: 'walk' },
  { ...DAY, ...FOR_SALE },
  { night: true, lift: false, view: 'center', sold: false, truck: true }
];

onPage('buying-a-home', (root) => {
  let scene: Scene | null = null;
  let current = 0;

  const steps = [...root.querySelectorAll<HTMLButtonElement>('[data-step]')];
  const details = [...root.querySelectorAll<HTMLElement>('[data-step-detail]')];

  /** Shows one step of the timeline and moves the live property to match. */
  const show = (index: number): void => {
    current = index;
    steps.forEach((step, k) => {
      step.setAttribute('aria-pressed', String(k === index));
      step.classList.toggle('is-reached', k <= index);
    });
    details.forEach((detail, k) => {
      detail.hidden = k !== index;
    });
    const patch = STEP_SCENES[index];
    if (patch) scene?.set(patch);
  };

  root.querySelector('[data-steps]')?.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest<HTMLButtonElement>('[data-step]') : null;
    const index = button ? steps.indexOf(button) : -1;
    if (index >= 0) show(index);
  });

  // The checklist counts what the visitor has ready.
  const checklist = root.querySelector<HTMLElement>('[data-checklist]');
  const tally = root.querySelector<HTMLElement>('[data-tally]');
  const count = (): void => {
    if (!checklist || !tally) return;
    const boxes = [...checklist.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')];
    const ready = boxes.filter((box) => box.checked).length;
    tally.textContent = ready === boxes.length ? 'That’s everything. Give us a call.' : `${ready} of ${boxes.length} ready`;
  };
  checklist?.addEventListener('change', count);
  count();

  void startScene(root, { home: 'house', land: 'nd', ...STEP_SCENES[current] }).then((started) => {
    scene = started;
  });
});
