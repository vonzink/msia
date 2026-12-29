import { isOwnedHome, type OwnedHome } from './labels';
import type { Land } from './scene-types';

/** What the visitor chose on the home page. The quote page starts from it. */
export interface PropertyBuild {
  home: OwnedHome;
  truck: boolean;
  car: boolean;
  land: Land;
}

const KEY = 'msia-build';

export function saveBuild(build: PropertyBuild): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(build));
  } catch {
    // Storage is blocked or full. The quote page then starts empty.
  }
}

/** Returns the saved choices and removes them, so a later visit to the quote page starts empty. */
export function takeBuild(): PropertyBuild | null {
  try {
    const raw = localStorage.getItem(KEY);
    localStorage.removeItem(KEY);
    if (!raw) return null;
    const saved: unknown = JSON.parse(raw);
    if (typeof saved !== 'object' || saved === null) return null;
    const { home, truck, car, land } = saved as Record<string, unknown>;
    if (!isOwnedHome(home)) return null;
    return { home, truck: truck === true, car: car === true, land: land === 'co' ? 'co' : 'nd' };
  } catch {
    return null;
  }
}
