// Exact looping romantic emoji selector adapted from Pirachanna/Advance-Birthday-Wishes-Alage
// Persists the last visit's picks in localStorage so every reload/visit cycles to a fresh emoji
// and no two labels share the same emoji in the same visit.

const STORAGE_KEY = 'ny2027-last-nonwish-emojis';

export const ROMANTIC_EMOJI_POOL = [
  '🥰', '😘', '💞', '😍', '💗', '💓',
  '💖', '💕', '💘', '💝', '💋', '❤️',
];

const KEYS = ['outerTitle', 'outerCaption', 'openButton', 'name', 'loveSub', 'cardLove'];

function readPrevious() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return {};
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function saveCurrent(next) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore quota / private-mode restrictions
  }
}

function shuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function pickFreshNonWishEmojis() {
  const prev = readPrevious();
  const used = new Set();
  const result = {};

  for (const key of KEYS) {
    const shuffled = shuffle(ROMANTIC_EMOJI_POOL);
    const chosen =
      shuffled.find((emoji) => !used.has(emoji) && emoji !== prev[key]) ??
      shuffled.find((emoji) => !used.has(emoji)) ??
      ROMANTIC_EMOJI_POOL[0];
    used.add(chosen);
    result[key] = chosen;
  }

  saveCurrent(result);
  return result;
}
