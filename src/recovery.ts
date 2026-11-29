export interface RouteRecord {
  path: string;
  title: string;
  kind: string;
  note: string;
  searchTerms: string[];
}

export interface RouteSuggestion {
  route: RouteRecord;
  confidence: number;
  reason: 'typo' | 'nearby';
}

export type RecoveryKind = 'alias' | 'suggestions' | 'unknown' | 'invalid';

export interface RecoveryResult {
  kind: RecoveryKind;
  normalizedPath: string | null;
  suggestions: RouteSuggestion[];
  aliasNote: string | null;
  envelope: number;
  dialogue: string;
  stamp: string;
  clue: string;
}

export const ROUTES: RouteRecord[] = [
  {
    path: '/',
    title: 'The Post Office',
    kind: 'home',
    note: 'Meet Pip and start a delivery.',
    searchTerms: ['home', 'post office', 'pip', 'start'],
  },
  {
    path: '/gallery/',
    title: 'Stamp Gallery',
    kind: 'collection',
    note: 'A small cabinet of original postage art.',
    searchTerms: ['gallery', 'stamp', 'art', 'collection'],
  },
  {
    path: '/archive/',
    title: 'Letter Archive',
    kind: 'stories',
    note: 'Read the letters Pip has safely delivered.',
    searchTerms: ['archive', 'letters', 'stories', 'delivery'],
  },
  {
    path: '/archive/first-delivery/',
    title: 'The First Delivery',
    kind: 'story',
    note: 'The little letter that began the route.',
    searchTerms: ['first', 'delivery', 'letter', 'story'],
  },
  {
    path: '/about/',
    title: 'About Pip',
    kind: 'about',
    note: 'How one tiny post office keeps the web connected.',
    searchTerms: ['about', 'pip', 'project', 'team'],
  },
  {
    path: '/contact/',
    title: 'Project Notes',
    kind: 'information',
    note: 'Project details, privacy, and source information.',
    searchTerms: ['contact', 'project', 'privacy', 'source', 'notes'],
  },
];

function searchTokens(value: string): string[] {
  return value
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLocaleLowerCase('en-US')
    .match(/[\p{L}\p{N}]+/gu) ?? [];
}

/** Search only real route records by their paths, titles, notes, and declared keywords. */
export function findRoutes(input: unknown): RouteRecord[] {
  if (typeof input !== 'string') return [];
  const query = input.trim().slice(0, 100);
  if (!query) return [...ROUTES];

  const exactPath = normalizePathname(query);
  if (query.includes('/')) {
    const exactRoute = ROUTES.find((route) => normalizePathname(route.path) === exactPath);
    if (exactRoute) return [exactRoute];
  }

  const terms = searchTokens(query);
  if (terms.length === 0) return [];
  const titleQuery = terms.join(' ');
  const titleMatches = ROUTES.filter((route) => {
    const title = searchTokens(route.title).join(' ');
    return title === titleQuery || (terms.length > 1 && title.endsWith(` ${titleQuery}`));
  });
  if (titleMatches.length > 0) return titleMatches;

  return ROUTES.filter((route) => {
    const routeTerms = searchTokens([
      route.path,
      route.title,
      route.kind,
      route.note,
      ...route.searchTerms,
    ].join(' '));
    return terms.every((term) => {
      const singular = term.length > 3 && term.endsWith('s') ? term.slice(0, -1) : term;
      return routeTerms.some((routeTerm) => routeTerm.startsWith(term) || routeTerm.startsWith(singular));
    });
  });
}

const EXPLICIT_ALIASES: Record<string, { destination: string; note: string }> = {
  '/letters/first-delivery': {
    destination: '/archive/first-delivery/',
    note: 'This letter moved to the archive. Pip filed it under its first arrival.',
  },
};

const DIALOGUES = [
  'A thread came loose. I have the letter safe.',
  'One tiny address slip. I can help with that.',
  'Hold my satchel. Let’s find this letter a home.',
  'The web has many paths. This one needs a little mending.',
];

const STAMPS = ['ROUTE MENDED', 'RETURN TO WEB', 'DELIVERED WITH CARE', 'THREAD REJOINED'];

function safeDecode(value: string): { value: string; valid: boolean } {
  try {
    return { value: decodeURIComponent(value), valid: true };
  } catch {
    return { value, valid: false };
  }
}

export function normalizePathname(input: unknown): string | null {
  if (typeof input !== 'string' || input.length === 0 || input.length > 4096) return null;
  if (/[\u0000-\u001f\u007f]/u.test(input)) return null;

  const rawPath = input.split(/[?#]/u, 1)[0] || '/';
  const decoded = safeDecode(rawPath);
  if (!decoded.valid || decoded.value.includes('\\') || /[\u0000-\u001f\u007f]/u.test(decoded.value)) return null;

  let path: string;
  try {
    path = decoded.value.normalize('NFC');
  } catch {
    return null;
  }

  if (!path.startsWith('/')) path = `/${path}`;
  path = path.replace(/\/{2,}/gu, '/');
  const segments = path.split('/');
  if (segments.some((segment) => segment === '.' || segment === '..')) return null;

  path = path.toLocaleLowerCase('en-US');
  if (path !== '/') path = path.replace(/\/+$/u, '');
  return path || '/';
}

export function hashAddress(value: string): number {
  let hash = 2166136261;
  for (const character of value) {
    hash ^= character.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/** A short, path-derived postmark; it is rendered locally and never persisted. */
export function makePostmark(address: string): string {
  return `TP-${hashAddress(address).toString(36).toLocaleUpperCase('en-US').padStart(7, '0')}`;
}

function editDistance(left: string, right: string): number {
  const previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let row = 1; row <= left.length; row += 1) {
    let diagonal = previous[0];
    previous[0] = row;
    for (let column = 1; column <= right.length; column += 1) {
      const above = previous[column];
      const substitution = diagonal + (left[row - 1] === right[column - 1] ? 0 : 1);
      previous[column] = Math.min(previous[column] + 1, previous[column - 1] + 1, substitution);
      diagonal = above;
    }
  }
  return previous[right.length];
}

function tokenSimilarity(missing: string, route: RouteRecord): number {
  const missingParts = missing.split('/').filter(Boolean);
  const routeParts = route.path.split('/').filter(Boolean);
  if (missingParts.length === 0 || routeParts.length === 0) return 0;

  const missingSlug = missingParts.at(-1) ?? '';
  const candidates = [routeParts.at(-1) ?? '', ...route.searchTerms];
  const slugScores = candidates.map((candidate) => {
    const distance = editDistance(missingSlug, candidate.toLocaleLowerCase('en-US'));
    return 1 - distance / Math.max(missingSlug.length, candidate.length, 1);
  });

  const sharedPrefix = missingParts.slice(0, -1).filter((part, index) => routeParts[index] === part).length;
  const prefixBonus = sharedPrefix > 0 ? Math.min(0.12, sharedPrefix * 0.06) : 0;
  const routeDepthPenalty = Math.min(0.14, Math.abs(missingParts.length - routeParts.length) * 0.035);
  return Math.max(0, Math.min(1, Math.max(...slugScores) + prefixBonus - routeDepthPenalty));
}

function addressCopy(hash: number, suggestion: RouteSuggestion | undefined): Pick<RecoveryResult, 'dialogue' | 'stamp' | 'clue' | 'envelope'> {
  const envelope = hash % 3;
  if (suggestion) {
    return {
      envelope,
      dialogue: DIALOGUES[hash % DIALOGUES.length],
      stamp: STAMPS[hash % STAMPS.length],
      clue: `The last line looks close to ${suggestion.route.path} (${suggestion.route.title}). The full address is on the route card.`,
    };
  }
  return {
    envelope,
    dialogue: DIALOGUES[hash % DIALOGUES.length],
    stamp: STAMPS[hash % STAMPS.length],
    clue: 'No readable forwarding note came with this letter. The route book below lists every real destination.',
  };
}

export function resolveRecovery(input: unknown): RecoveryResult {
  const normalizedPath = normalizePathname(input);
  const seed = typeof input === 'string' ? input : String(input ?? '');
  const hash = hashAddress(seed);

  if (normalizedPath === null) {
    return {
      kind: 'invalid',
      normalizedPath: null,
      suggestions: [],
      aliasNote: null,
      ...addressCopy(hash, undefined),
    };
  }

  const alias = EXPLICIT_ALIASES[normalizedPath];
  if (alias) {
    const route = ROUTES.find((candidate) => candidate.path === alias.destination);
    if (!route) return { kind: 'unknown', normalizedPath, suggestions: [], aliasNote: null, ...addressCopy(hash, undefined) };
    const suggestion = { route, confidence: 1, reason: 'typo' as const };
    return {
      kind: 'alias',
      normalizedPath,
      suggestions: [suggestion],
      aliasNote: alias.note,
      ...addressCopy(hash, suggestion),
    };
  }

  const existing = ROUTES.find((route) => normalizePathname(route.path) === normalizedPath);
  if (existing) {
    return {
      kind: 'suggestions',
      normalizedPath,
      suggestions: [{ route: existing, confidence: 1, reason: 'nearby' }],
      aliasNote: 'This address is in the route book. Open its canonical page below.',
      ...addressCopy(hash, { route: existing, confidence: 1, reason: 'nearby' }),
    };
  }

  const suggestions = ROUTES
    .filter((route) => route.path !== '/')
    .map((route) => ({ route, confidence: tokenSimilarity(normalizedPath, route), reason: 'typo' as const }))
    .filter((candidate) => candidate.confidence >= 0.68)
    .sort((left, right) => right.confidence - left.confidence || left.route.path.localeCompare(right.route.path, 'en'))
    .slice(0, 3);

  const confidentSuggestions = suggestions.length > 0 ? suggestions : [];
  const first = confidentSuggestions[0];
  return {
    kind: first ? 'suggestions' : 'unknown',
    normalizedPath,
    suggestions: confidentSuggestions,
    aliasNote: null,
    ...addressCopy(hash, first),
  };
}
