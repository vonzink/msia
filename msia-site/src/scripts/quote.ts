import { takeBuild } from './shared/build-store';
import { onChoice, syncChoices } from './shared/choices';
import { HOME_NAMES, LAND_NAMES, isLand, isOwnedHome } from './shared/labels';
import { onPage } from './shared/page';
import { startScene } from './shared/scene-stage';
import type { HomeKind, Land, Scene, SceneState } from './shared/scene-types';

/** Steps 0 to 3 ask a question. Step 4 is the thank-you screen. */
const THANKS_STEP = 4;

interface QuoteState {
  step: number;
  /** '' until the visitor picks one. 'none' means vehicles only. */
  home: HomeKind | '';
  truck: boolean;
  car: boolean;
  land: Land;
  zip: string;
  name: string;
  phone: string;
  when: string;
}

const digits = (text: string): string => text.replace(/\D/g, '');

/** True when the current step is not answered well enough to go on. */
function isBlocked(s: QuoteState): boolean {
  const anyVehicle = s.truck || s.car;
  if (s.step === 0) return !s.home;
  if (s.step === 1) return s.home === 'none' && !anyVehicle;
  if (s.step === 2) return !/^\d{5}$/.test(s.zip);
  if (s.step === 3) return !s.name.trim() || digits(s.phone).length < 10;
  return false;
}

function nextLabel(s: QuoteState): string {
  if (s.step === 3) return 'Ask for my quote';
  if (s.step === 1 && !s.truck && !s.car && s.home !== 'none') return 'Skip';
  return 'Next';
}

function summary(s: QuoteState): string {
  const kinds = [isOwnedHome(s.home) ? HOME_NAMES[s.home] : '', s.truck || s.car ? 'auto' : ''].filter(Boolean).join(' and ');
  const phone = digits(s.phone).replace(/^1?(\d{3})(\d{3})(\d{4})$/, '($1) $2-$3');
  const when = s.when === 'Any time' ? '.' : ` in the ${s.when.toLowerCase()}.`;
  return `We’ll talk about ${kinds} insurance in ${LAND_NAMES[s.land]} and call ${phone}${when}`;
}

onPage('quote', (root) => {
  const form = root.querySelector<HTMLFormElement>('[data-quote-form]');
  const title = root.querySelector<HTMLElement>('[data-quote-title]');
  const progress = root.querySelector<HTMLElement>('[data-quote-progress]');
  const summaryLine = root.querySelector<HTMLElement>('[data-quote-summary]');
  const back = root.querySelector<HTMLButtonElement>('[data-quote-back]');
  const next = root.querySelector<HTMLButtonElement>('[data-quote-next]');
  const steps = [...root.querySelectorAll<HTMLElement>('[data-quote-step]')];
  if (!form || !title || !back || !next) return;

  // Start from what the visitor built on the home page, if anything.
  const saved = takeBuild();
  const state: QuoteState = { step: 0, home: '', truck: false, car: false, land: 'nd', zip: '', name: '', phone: '', when: 'Any time', ...saved };
  let scene: Scene | null = null;

  /** The part of the state the live property shows. */
  const property = (): Partial<SceneState> => ({ home: state.home || 'none', truck: state.truck, car: state.car, land: state.land });

  const render = (): void => {
    const thanks = state.step === THANKS_STEP;
    steps.forEach((step, k) => {
      step.hidden = k !== state.step;
    });
    title.textContent = thanks
      ? `Thanks, ${state.name.trim().split(' ')[0] || 'there'}. We’ll call you.`
      : (steps[state.step]?.dataset.title ?? '');
    if (thanks && summaryLine) summaryLine.textContent = summary(state);

    progress?.setAttribute('aria-valuenow', String(state.step));
    progress?.querySelectorAll('span').forEach((bar, k) => {
      bar.dataset.state = k < state.step ? 'done' : k === state.step ? 'current' : 'todo';
    });

    syncChoices(form, state);
    back.hidden = state.step === 0 || thanks;
    next.hidden = thanks;
    next.disabled = isBlocked(state);
    next.textContent = nextLabel(state);
  };

  const change = (patch: Partial<QuoteState>): void => {
    Object.assign(state, patch);
    render();
    scene?.set(property());
  };

  const go = (step: number): void => {
    state.step = step;
    render();
    scene?.set({ night: step === THANKS_STEP });
    // Puts keyboard and screen-reader users at the new question.
    title.focus();
  };

  onChoice(form, (choice) => {
    if (choice.kind === 'toggle') change({ [choice.key]: !state[choice.key] });
    else if (choice.key === 'home' && (isOwnedHome(choice.value) || choice.value === 'none')) change({ home: choice.value });
    else if (choice.key === 'land' && isLand(choice.value)) change({ land: choice.value });
  });

  form.addEventListener('input', (event) => {
    const field = event.target;
    if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement)) return;
    if (field.name === 'zip' || field.name === 'name' || field.name === 'phone' || field.name === 'when') {
      state[field.name] = field.value;
      render();
    }
  });

  back.addEventListener('click', () => go(state.step - 1));

  // Next is the form's submit button, so Enter in a field also moves on.
  // The request is not sent anywhere yet: the last step only shows the thank-you screen.
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (state.step < THANKS_STEP && !isBlocked(state)) go(state.step + 1);
  });

  render();

  // The lot starts empty. Choices made so far then arrive on it.
  void startScene(root, { home: 'none', truck: false, car: false, land: 'nd', view: 'quote' }).then((started) => {
    if (!started) return;
    scene = started;
    window.setTimeout(() => started.set({ ...property(), night: state.step === THANKS_STEP }), 350);
  });
});
