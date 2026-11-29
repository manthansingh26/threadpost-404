import { findRoutes, makePostmark, ROUTES, resolveRecovery, type RecoveryResult, type RouteRecord } from './recovery.js';

const byId = <T extends HTMLElement>(id: string): T | null => document.getElementById(id) as T | null;
const missingPath = window.location.pathname || '/';
const result: RecoveryResult = resolveRecovery(missingPath);

const addressLine = byId<HTMLElement>('missing-address');
const fullAddress = byId<HTMLElement>('full-address');
const routeStatus = byId<HTMLElement>('route-status');
const deliveryExplanation = byId<HTMLElement>('delivery-explanation');
const matchHonesty = byId<HTMLElement>('match-honesty');
const envelope = byId<HTMLElement>('envelope');
const inspectButton = byId<HTMLButtonElement>('inspect-envelope');
const clue = byId<HTMLElement>('envelope-clue');
const suggestionPanel = byId<HTMLElement>('suggestion-panel');
const destinationOptions = byId<HTMLElement>('destination-options');
const deliverButton = byId<HTMLButtonElement>('deliver-button');
const resetButton = byId<HTMLButtonElement>('reset-delivery');
const deliveryOutcome = byId<HTMLElement>('delivery-outcome');
const outcomeMessage = byId<HTMLElement>('outcome-message');
const destinationLink = byId<HTMLAnchorElement>('destination-link');
const completionStamp = byId<HTMLElement>('completion-stamp');
const deliveryStatus = byId<HTMLElement>('delivery-status');
const mapScene = byId<HTMLElement>('map-scene');
const searchForm = byId<HTMLFormElement>('route-search');
const searchInput = byId<HTMLInputElement>('route-query');
const searchFeedback = byId<HTMLElement>('search-feedback');
const routeIndex = byId<HTMLUListElement>('route-index');
const noResults = byId<HTMLElement>('no-results');
const replayButton = byId<HTMLButtonElement>('replay-delivery');

if (addressLine && fullAddress) {
  const preview = missingPath.length > 120 ? `${missingPath.slice(0, 88)}…${missingPath.slice(-24)}` : missingPath;
  addressLine.textContent = preview;
  fullAddress.textContent = missingPath;
  if (missingPath.length > 120) addressLine.setAttribute('aria-label', `Address shortened on screen. Use Read the complete address for the full value.`);
}

if (envelope) envelope.dataset.envelope = String(result.envelope);

type DeliveryState = 'idle' | 'delivering' | 'complete';
let animationTimer: number | undefined;
let deliveryRun = 0;
let deliveryState: DeliveryState = 'idle';

function setEnvelopeOpen(open: boolean, announce = false): void {
  if (inspectButton) {
    inspectButton.setAttribute('aria-expanded', String(open));
    inspectButton.textContent = open ? 'Close the envelope' : 'Open the envelope';
  }
  envelope?.classList.toggle('is-open', open);
  if (clue) {
    clue.textContent = open ? result.clue : '';
    clue.hidden = !open;
  }
  if (announce && deliveryStatus) {
    deliveryStatus.textContent = open ? 'Envelope opened. Pip found an address clue.' : 'Envelope closed.';
  }
}

setEnvelopeOpen(false);

function routeKey(route: RouteRecord): string {
  if (route.path === '/') return 'home';
  if (route.path === '/archive/first-delivery/') return 'first-delivery';
  return route.path.split('/').filter(Boolean).at(-1) ?? 'home';
}

function getOption(path: string): HTMLButtonElement | null {
  if (!destinationOptions) return null;
  return Array.from(destinationOptions.querySelectorAll<HTMLButtonElement>('[data-path]')).find((button) => button.dataset.path === path) ?? null;
}

function selectDestination(path: string, announce = true): void {
  const option = getOption(path);
  if (!option || !destinationOptions) return;
  const previousPath = destinationOptions.querySelector<HTMLButtonElement>('[data-path][aria-pressed="true"]')?.dataset.path;
  if (previousPath !== path && deliveryState !== 'idle') {
    clearDeliveryAnimation();
    if (deliveryOutcome) deliveryOutcome.hidden = true;
  }
  destinationOptions.querySelectorAll<HTMLButtonElement>('[data-path]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button === option));
  });
  if (deliverButton) deliverButton.disabled = false;
  if (announce && deliveryStatus) {
    const route = ROUTES.find((entry) => entry.path === path);
    deliveryStatus.textContent = route ? `${route.title} selected as the delivery destination.` : 'Destination selected.';
  }
}

function renderRecovery(): void {
  if (!routeStatus || !deliveryExplanation || !matchHonesty || !suggestionPanel) return;

  if (result.kind === 'alias') {
    routeStatus.textContent = 'This page has moved. Pip found a forwarding note for the old address.';
    deliveryExplanation.textContent = 'The forwarding note points to a real page. Check the envelope, then confirm the delivery yourself.';
    matchHonesty.textContent = 'This address has an explicit forwarding note. Pip will ask before connecting it to the new page.';
  } else if (result.suggestions.length > 0) {
    routeStatus.textContent = 'This page does not exist. Pip found a nearby address that may be the one you meant.';
    deliveryExplanation.textContent = 'Pip found a close spelling match. It is only a suggestion; choose a stop and confirm the delivery yourself.';
    matchHonesty.textContent = 'Pip can spot a close address, but a suggestion is never a redirect. Choose a route or use the search below.';
  } else if (result.kind === 'invalid') {
    routeStatus.textContent = 'This page does not exist. The address could not be read safely, so Pip found no match.';
    deliveryExplanation.textContent = 'There is no safe forwarding match for this address. You can choose any real stop or follow a directory link.';
    matchHonesty.textContent = 'This address could not be read safely. No destination was invented; the route book lists every real page.';
  } else {
    routeStatus.textContent = 'This page does not exist. Pip found no matching address in the route book.';
    deliveryExplanation.textContent = 'No matching forwarding note came with this letter. Choose a real stop if you know where it belongs.';
    matchHonesty.textContent = 'No matching address was found. Search the route book, choose a real destination, or take the home route.';
  }

  if (result.suggestions.length > 0) {
    const suggestion = result.suggestions[0];
    const kicker = document.createElement('p');
    kicker.className = 'suggestion-kicker';
    kicker.textContent = result.kind === 'alias' ? 'FORWARDED ADDRESS' : 'CLOSEST SPELLING MATCH';

    const title = document.createElement('strong');
    title.textContent = suggestion.route.title;
    const path = document.createElement('code');
    path.textContent = suggestion.route.path;

    const link = document.createElement('a');
    link.href = suggestion.route.path;
    link.className = 'suggestion-link';
    link.textContent = 'Open this real page now';

    const content = document.createElement('p');
    content.className = 'suggestion-address';
    content.append(title, document.createTextNode(' '), path);

    const note = document.createElement('p');
    note.className = 'suggestion-note';
    note.textContent = result.aliasNote ?? 'One small spelling slip makes this a likely stop. It still needs your confirmation.';

    suggestionPanel.replaceChildren(kicker, content, note, link);
    suggestionPanel.hidden = false;
    selectDestination(suggestion.route.path, false);
  } else {
    suggestionPanel.replaceChildren();
    suggestionPanel.hidden = true;
  }
}

renderRecovery();

if (inspectButton && envelope && clue) {
  inspectButton.addEventListener('click', () => {
    const opening = inspectButton.getAttribute('aria-expanded') !== 'true';
    setEnvelopeOpen(opening, true);
  });
}

if (destinationOptions) {
  destinationOptions.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const option = target.closest<HTMLButtonElement>('[data-path]');
    if (option?.dataset.path) selectDestination(option.dataset.path);
  });
}

function chosenRoute(): RouteRecord | undefined {
  if (!destinationOptions) return undefined;
  const selected = destinationOptions.querySelector<HTMLButtonElement>('[data-path][aria-pressed="true"]');
  return ROUTES.find((route) => route.path === selected?.dataset.path);
}

function clearDeliveryAnimation(): void {
  deliveryRun += 1;
  if (animationTimer !== undefined) window.clearTimeout(animationTimer);
  animationTimer = undefined;
  deliveryState = 'idle';
  if (mapScene) {
    const destinationClasses = Array.from(mapScene.classList).filter((name) => name.startsWith('destination-'));
    mapScene.classList.remove('is-delivering', 'is-connected', ...destinationClasses);
  }
  deliveryOutcome?.classList.remove('is-stamped');
  destinationOptions?.querySelectorAll<HTMLButtonElement>('[data-path]').forEach((button) => { button.disabled = false; });
  if (deliverButton) deliverButton.disabled = false;
  if (replayButton) replayButton.disabled = false;
}

function deliver(): void {
  if (deliveryState === 'delivering') return;
  const route = chosenRoute();
  if (!route || !mapScene || !deliveryOutcome || !deliverButton || !completionStamp || !outcomeMessage || !destinationLink) return;

  clearDeliveryAnimation();
  const run = deliveryRun;
  deliveryState = 'delivering';
  const key = routeKey(route);
  mapScene.classList.add(`destination-${key}`, 'is-delivering');
  destinationOptions?.querySelectorAll<HTMLButtonElement>('[data-path]').forEach((button) => { button.disabled = true; });
  setEnvelopeOpen(true);
  if (deliveryStatus) deliveryStatus.textContent = `Pip is carrying the letter to ${route.title}.`;
  deliverButton.disabled = true;
  if (replayButton) replayButton.disabled = true;
  deliveryOutcome.hidden = false;
  deliveryOutcome.classList.remove('is-stamped');
  completionStamp.textContent = 'IN TRANSIT';

  let completionMessage: string;
  if (result.suggestions.some((item) => item.route.path === route.path)) {
    completionMessage = `Pip reconnected the thread to ${route.title}. The missing page is still missing; this is its real next stop.`;
  } else if (result.kind === 'unknown' || result.kind === 'invalid') {
    completionMessage = `You chose ${route.title}. Pip found no matching address for this letter, so this is your chosen stop.`;
  } else {
    completionMessage = `Pip carried the letter to ${route.title}, the real stop you chose.`;
  }
  outcomeMessage.textContent = `Pip is carrying the letter to ${route.title}. The delivery is still in transit.`;
  destinationLink.textContent = `Open ${route.title}`;
  destinationLink.href = route.path;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  animationTimer = window.setTimeout(() => {
    if (run !== deliveryRun) return;
    deliveryState = 'complete';
    mapScene.classList.add('is-connected');
    mapScene.classList.remove('is-delivering');
    deliveryOutcome.classList.add('is-stamped');
    outcomeMessage.textContent = completionMessage;
    deliverButton.disabled = false;
    if (replayButton) replayButton.disabled = false;
    destinationOptions?.querySelectorAll<HTMLButtonElement>('[data-path]').forEach((button) => { button.disabled = false; });
    const postmark = makePostmark(missingPath);
    completionStamp.textContent = postmark;
    if (deliveryStatus) deliveryStatus.textContent = `Delivery complete. ${route.title} is ready to open. Pip's ${result.stamp.toLocaleLowerCase('en-US')} postmark is ${postmark}.`;
    animationTimer = undefined;
  }, reducedMotion ? 30 : 1250);
}

function resetDelivery(): void {
  clearDeliveryAnimation();
  deliveryOutcome && (deliveryOutcome.hidden = true);
  setEnvelopeOpen(false);
  const firstSuggestion = result.suggestions[0]?.route.path;
  if (firstSuggestion) selectDestination(firstSuggestion, false);
  else {
    destinationOptions?.querySelectorAll<HTMLButtonElement>('[data-path]').forEach((button) => button.setAttribute('aria-pressed', 'false'));
    if (deliverButton) deliverButton.disabled = true;
  }
  if (deliveryStatus) deliveryStatus.textContent = 'Delivery reset. Choose a destination to begin again.';
}

deliverButton?.addEventListener('click', deliver);
replayButton?.addEventListener('click', deliver);
resetButton?.addEventListener('click', resetDelivery);

function searchRoutes(): void {
  if (!routeIndex || !searchInput || !searchFeedback || !noResults) return;
  const rawQuery = searchInput.value.trim();
  const query = rawQuery.slice(0, 100);
  const matchedPaths = new Set(findRoutes(query).map((route) => route.path));
  let matchCount = 0;
  for (const item of Array.from(routeIndex.querySelectorAll<HTMLLIElement>('li[data-search]'))) {
    const path = item.querySelector<HTMLAnchorElement>('a')?.getAttribute('href');
    const visible = query.length === 0 || (typeof path === 'string' && matchedPaths.has(path));
    item.hidden = !visible;
    if (visible) matchCount += 1;
  }
  noResults.hidden = matchCount > 0;
  searchFeedback.textContent = query.length === 0
    ? 'All six real destinations are listed below.'
    : `${matchCount} ${matchCount === 1 ? 'real page matches' : 'real pages match'} “${rawQuery.slice(0, 80)}${rawQuery.length > 80 ? '…' : ''}”.`;
}

searchForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  searchRoutes();
});
searchInput?.addEventListener('input', searchRoutes);
