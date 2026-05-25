const HISTORY_KEY = 'flipforge-history';
const PRESETS_KEY = 'flipforge-presets';

function readJsonArray(key, fallback) {
  try {
    if (typeof localStorage === 'undefined') {
      return fallback;
    }

    const savedValue = localStorage.getItem(key);

    if (!savedValue) {
      return fallback;
    }

    const parsedValue = JSON.parse(savedValue);

    // Old or manually edited browser data can be anything, so only arrays are trusted.
    return Array.isArray(parsedValue) ? parsedValue : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    if (typeof localStorage === 'undefined') {
      return;
    }

    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private browsing or blocked storage should not crash the app.
  }
}

export function loadHistory() {
  return readJsonArray(HISTORY_KEY, []);
}

export function saveHistory(history) {
  writeJson(HISTORY_KEY, Array.isArray(history) ? history : []);
}

export function loadSavedPresets(defaultPresets) {
  const savedPresets = readJsonArray(PRESETS_KEY, defaultPresets);

  if (!savedPresets.length) {
    return defaultPresets;
  }

  return savedPresets;
}

export function savePresets(presets) {
  writeJson(PRESETS_KEY, Array.isArray(presets) ? presets : []);
}
