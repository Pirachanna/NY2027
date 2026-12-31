// Wishes copied from Pirachanna/Advance-Birthday-Wishes-Alage
// "Advance" removed and "Happy Birthday" renamed to "Happy New Year";
// the 2 wishes containing "Alageswari" have been removed (65 wishes total).

export const FIRST_FIXED_WISH = 'Happy New Year Hermy Alagi';

export const MIDDLE_WISHES = [
  'Happy New Year Di En Alagu Bhuvaneswari',
  'Happy New Year Di En Alagu Bhuvanavey',
  'Happy New Year Prachu Bhuvana',
  'Happy New Year Prachu Bhuvaneswari',
  'Happy New Year Pirachanna Bhuvaneswari',
  'Happy New Year Pirachanna Bhuvana',
  'Happy New Year Di En Alagu Pondatiyeee',
  'Happy New Year Alage',
  'Happy New Year Chellame',
  'Happy New Year Thangame',
  'Happy New Year Di En Alagi',
  'Happy New Year Di En Hermy Alagi',
  'Happy New Year Di Ennavaley',
  'Happy New Year Papoooiii',
  'Happy New Year Di En Alagu Papooiii',
  'Happy New Year Ammu Kutty',
  'Happy New Year Di En Amulu Kutty',
  'Happy New Year Di En Ulage',
  'Happy New Year Di En Alagu Bujji Kutty',
  'Happy New Year Ammu Baby',
  'Happy New Year Amulu Baby',
  'Happy New Year Di En Alagu Kuttiye',
  'Happy New Year Di En Alagu kutty pilla',
  'Happy New Year Di En Alagu Chellame',
  'Happy New Year Di En Alagu Thangame',
  'Happy New Year Di En Alagu Papaaa',
  'Happy New Year Papaaaaaa',
  'Happy New Year Di En Alagu Papa vey',
  'Happy New Year Bujji Kutty',
  'Happy New Year Papu Kutty',
  'Happy New Year Di En Alagu Dhevatha Chella Thanga Peralagi Pondatiyeee',
  'Happy New Year Kutty Pisku',
  'Happy New Year Di En Alagu Kutty Chellame',
  'Happy New Year Di En Alagu Kutty Thangame',
  'Happy New Year Di En Uyirey',
  'Happy New Year Di En Uyirilum Melanavaley',
  'Happy New Year Di En Alagu Dhevathaiyeee',
  'Happy New Year Di En Alagiyeee',
  'Happy New Year Ammoiii',
  'Happy New Year Moiii',
  'Happy New Year Pallavi Amma',
  'Happy New Year Di En Thaarame',
  'Happy New Year Di En Alagu Thaarame',
  'Happy New Year Di En Alagu Chamathu Kutty',
  'Happy New Year Chamathu Kutty',
  'Happy New Year Kutty Alagi',
  'Happy New Year Anbe',
  'Happy New Year En Anbe',
  'Ammadi Happy New Year Di Ma',
  'Happy New Year Bablu Kutty',
  'Happy New Year Bommu Kutty',
  'Happy New Year Di En Alagu Bommu Kutty',
  'Happy New Year Amulu Kutty Baby',
  'Happy New Year Bablu Baby',
  'Happy New Year Hermoine',
  'Happy New Year Bommoiii',
  'Happy New Year Di En Alagu Bablu Baby',
  'Happy New Year Di En Alagu Hermoine',
  'Happy New Year Di En Alagu Bommoiii',
];

export const LAST_FIXED_WISHES = [
  'Ummmmaaaa Papaaaa',
  'Oiii Angaium Ummmmmaa Papaaaaaaaaaa',
  'Ma Love You',
  'Love You Alage',
  'Love You Di En Alagu Pondatiyeeeeeeeeeee',
];

const LAST_ORDER_KEY = 'ny2027-last-wish-order-v2';

function shuffleArray(items, rng) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function readPreviousSignature() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return '';
    return window.localStorage.getItem(LAST_ORDER_KEY) ?? '';
  } catch {
    return '';
  }
}

function saveSignature(signature) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(LAST_ORDER_KEY, signature);
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

/**
 * Builds the 65-wish rotation with position 1 (#0) and the last 5 (#60–#64)
 * locked in exact order, and the 59 middle wishes shuffled freshly on every visit.
 */
export function buildShuffledWishes(rng = Math.random, previousSignature) {
  const prevSig = previousSignature ?? readPreviousSignature();
  let shuffled = shuffleArray(MIDDLE_WISHES, rng);
  let nextSig = shuffled.join('||');

  if (MIDDLE_WISHES.length > 1 && nextSig === prevSig) {
    for (let attempt = 0; attempt < 4 && nextSig === prevSig; attempt += 1) {
      shuffled = shuffleArray(MIDDLE_WISHES, rng);
      nextSig = shuffled.join('||');
    }
    if (nextSig === prevSig) {
      const [first, ...rest] = shuffled;
      shuffled = [...rest, first];
      nextSig = shuffled.join('||');
    }
  }

  saveSignature(nextSig);
  return [FIRST_FIXED_WISH, ...shuffled, ...LAST_FIXED_WISHES];
}
