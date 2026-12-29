import type { HomeKind, Land } from './scene-types';

/** A home the visitor lives in. 'none' (vehicles only) is not one of them. */
export type OwnedHome = Exclude<HomeKind, 'none'>;

/** How each home is named in a sentence: "We'll talk about <name> insurance". */
export const HOME_NAMES: Record<OwnedHome, string> = {
  house: 'home',
  renters: 'renters',
  condo: 'condo',
  manufactured: 'manufactured home',
  cabin: 'second home'
};

export const LAND_NAMES: Record<Land, string> = { nd: 'North Dakota', co: 'Colorado' };

export const isOwnedHome = (value: unknown): value is OwnedHome => typeof value === 'string' && value in HOME_NAMES;
export const isLand = (value: unknown): value is Land => typeof value === 'string' && value in LAND_NAMES;
