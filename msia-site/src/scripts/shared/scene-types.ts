/** Types for the 3D scene in src/scene (plain JavaScript, bundled to msia-scene.js). */

export type HomeKind = 'house' | 'renters' | 'condo' | 'manufactured' | 'cabin' | 'none';
export type Land = 'nd' | 'co';
export type SceneView = 'hero' | 'center' | 'quote' | 'whole' | 'shed' | 'inside' | 'walk' | 'away' | 'auto' | 'drive';

export interface SceneState {
  home: HomeKind;
  truck: boolean;
  car: boolean;
  land: Land;
  night: boolean;
  /** false keeps the windows dark at night. */
  lights: boolean;
  /** true lifts the roof off. */
  lift: boolean;
  sold: boolean;
  /** Moves the picture sideways to leave room for text (0.2 is a fifth of the width). */
  shift: number;
  view: SceneView;
  /** Soft-light passes. Set only when the scene is created. */
  samples: number;
}

export interface Scene {
  /** Animates to the new state. */
  set(patch: Partial<SceneState>): void;
  destroy(): void;
}

declare global {
  interface Window {
    MSIAScene?: new (canvas: HTMLCanvasElement, state?: Partial<SceneState>) => Scene;
  }
}
