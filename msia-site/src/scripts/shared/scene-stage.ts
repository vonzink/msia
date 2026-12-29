import type { Scene, SceneState } from './scene-types';

let sceneScript: Promise<void> | undefined;

/** Loads msia-scene.js once. It is large, so pages load it after their own content. */
function loadSceneScript(src: string): Promise<void> {
  if (window.MSIAScene) return Promise.resolve();
  sceneScript ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Could not load ${src}`));
    document.head.appendChild(script);
  });
  return sceneScript;
}

/**
 * Starts the live 3D scene on the page's stage and fades the canvas in over the still image.
 * Returns null when the scene cannot run (script blocked, no WebGL). The still image stays.
 */
export async function startScene(root: HTMLElement, initial: Partial<SceneState>): Promise<Scene | null> {
  const canvas = root.querySelector<HTMLCanvasElement>('[data-stage] canvas');
  const src = root.dataset.sceneSrc;
  if (!canvas || !src) return null;
  try {
    await loadSceneScript(src);
    if (!window.MSIAScene) return null;
    const scene = new window.MSIAScene(canvas, initial);
    canvas.classList.add('is-live');
    return scene;
  } catch {
    return null;
  }
}
