// The installed build's version (from package.json at build time) and gentle update helpers.
// The service worker updates itself (registerType: autoUpdate); these only make that visible.
export const APP_VERSION = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : 'dev';

/** Returns the previous version if this start is the first one after an update, otherwise null. */
export function versionChange(store = globalThis.localStorage) {
  try {
    const prev = store.getItem('nq.version');
    store.setItem('nq.version', APP_VERSION);
    return prev && prev !== APP_VERSION ? prev : null;
  } catch { return null; }
}

/** Ask the browser to look for a newer version now. Resolves to 'updating' | 'current' | 'offline' | 'unsupported'. */
export async function checkForUpdate() {
  if (!('serviceWorker' in navigator)) return 'unsupported';
  if (!navigator.onLine) return 'offline';
  const reg = await navigator.serviceWorker.getRegistration();
  if (!reg) return 'unsupported';
  try { await reg.update(); } catch { return 'offline'; }
  return reg.installing || reg.waiting ? 'updating' : 'current';   // autoUpdate reloads the page once the new version is ready
}
