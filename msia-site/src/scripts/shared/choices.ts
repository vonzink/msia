/**
 * Choice buttons (.msia-choice) on the home and quote pages.
 *
 *   <button data-pick="home" data-value="cabin">   one of a set: picking it replaces the last pick
 *   <button data-toggle="truck">                   on or off
 */
export type Choice = { kind: 'pick'; key: 'home' | 'land'; value: string } | { kind: 'toggle'; key: 'truck' | 'car' };

export interface ChoiceState {
  home: string;
  land: string;
  truck: boolean;
  car: boolean;
}

function readChoice(button: HTMLElement): Choice | null {
  const { pick, value, toggle } = button.dataset;
  if ((pick === 'home' || pick === 'land') && value !== undefined) return { kind: 'pick', key: pick, value };
  if (toggle === 'truck' || toggle === 'car') return { kind: 'toggle', key: toggle };
  return null;
}

/** Calls `onChoice` when the visitor clicks a choice button inside `scope`. */
export function onChoice(scope: HTMLElement, onChoice: (choice: Choice) => void): void {
  scope.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest<HTMLButtonElement>('button[data-pick], button[data-toggle]') : null;
    const choice = button ? readChoice(button) : null;
    if (choice) onChoice(choice);
  });
}

/** Presses in the buttons that match `state` and releases the others. */
export function syncChoices(scope: HTMLElement, state: ChoiceState): void {
  scope.querySelectorAll<HTMLButtonElement>('button[data-pick], button[data-toggle]').forEach((button) => {
    const choice = readChoice(button);
    if (!choice) return;
    const pressed = choice.kind === 'pick' ? state[choice.key] === choice.value : state[choice.key];
    button.setAttribute('aria-pressed', String(pressed));
  });
}
