import { onPage } from './shared/page';
import { startScene } from './shared/scene-stage';
import type { Scene, SceneState } from './shared/scene-types';

const DAY = { lift: false, night: false, lights: true } as const;

/** What the live property shows for each part of the policy (data-part in the markup). */
const PART_SCENES = {
  house: { ...DAY, view: 'whole' },
  buildings: { ...DAY, view: 'shed' },
  things: { ...DAY, view: 'inside', lift: true },
  liability: { ...DAY, view: 'walk' },
  away: { lift: false, night: true, lights: false, view: 'away' }
} satisfies Record<string, Partial<SceneState>>;

type PartName = keyof typeof PART_SCENES;
const isPart = (value: string | undefined): value is PartName => value !== undefined && value in PART_SCENES;

onPage('home-insurance', (root) => {
  let scene: Scene | null = null;
  let current: PartName = 'house';

  const list = root.querySelector<HTMLElement>('[data-parts]');
  const parts = [...root.querySelectorAll<HTMLElement>('[data-part]')];

  /** Opens one part, closes the others, and moves the live property to match. */
  const open = (name: PartName): void => {
    current = name;
    for (const part of parts) {
      const on = part.dataset.part === name;
      part.classList.toggle('is-open', on);
      part.querySelector('button')?.setAttribute('aria-expanded', String(on));
      const body = part.querySelector<HTMLElement>('.msia-part__body');
      if (body) body.hidden = !on;
    }
    scene?.set(PART_SCENES[name]);
  };

  list?.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest('button') : null;
    const name = button?.closest<HTMLElement>('[data-part]')?.dataset.part;
    if (isPart(name)) open(name);
  });

  void startScene(root, { home: 'house', truck: true, land: 'nd', ...PART_SCENES[current] }).then((started) => {
    scene = started;
  });
});
