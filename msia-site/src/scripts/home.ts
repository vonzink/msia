import { saveBuild, type PropertyBuild } from './shared/build-store';
import { onChoice, syncChoices } from './shared/choices';
import { HOME_NAMES, LAND_NAMES, isLand, isOwnedHome } from './shared/labels';
import { onPage } from './shared/page';
import { startScene } from './shared/scene-stage';
import type { Scene } from './shared/scene-types';
import { enableTilt } from './shared/tilt';

onPage('home', (root) => {
  const build: PropertyBuild = { home: 'house', truck: true, car: false, land: 'nd' };
  let scene: Scene | null = null;

  const panel = root.querySelector<HTMLElement>('[data-builder]');
  const line = root.querySelector<HTMLElement>('[data-build-line]');

  /** Makes the buttons and the summary line match `build`. */
  const render = (): void => {
    if (panel) syncChoices(panel, build);
    if (line) {
      const auto = build.truck || build.car ? ' and auto' : '';
      line.textContent = `We’ll talk about ${HOME_NAMES[build.home]}${auto} insurance in ${LAND_NAMES[build.land]}.`;
    }
  };

  const change = (patch: Partial<PropertyBuild>): void => {
    Object.assign(build, patch);
    render();
    scene?.set(patch);
  };

  if (panel) {
    onChoice(panel, (choice) => {
      if (choice.kind === 'toggle') change({ [choice.key]: !build[choice.key] });
      else if (choice.key === 'home' && isOwnedHome(choice.value)) change({ home: choice.value });
      else if (choice.key === 'land' && isLand(choice.value)) change({ land: choice.value });
    });
  }

  // Hands the choices to the quote page.
  root.querySelector('[data-keep-build]')?.addEventListener('click', () => saveBuild(build));

  render();
  enableTilt(root);

  // The lot starts empty, then the home and the vehicles arrive.
  void startScene(root, { home: 'none', truck: false, car: false, land: build.land, view: 'hero' }).then((started) => {
    if (!started) return;
    scene = started;
    window.setTimeout(() => {
      started.set({ home: build.home, land: build.land });
      window.setTimeout(() => started.set({ truck: build.truck, car: build.car }), 650);
    }, 350);
  });
});
