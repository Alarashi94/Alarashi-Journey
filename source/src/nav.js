// Android back gesture support. Every open panel (sheet, viewer, popup) is one browser-history step,
// so "back" closes the top panel instead of leaving the app. Tabs other than Today are one step too.
import { useEffect, useRef } from 'preact/hooks';

const layers = [];          // open panels, top = last
let skip = 0;               // history.back() calls we triggered ourselves
let rootHandler = null;     // called when back is pressed with no panel open

addEventListener('popstate', () => {
  if (skip > 0) { skip--; return; }
  const top = layers[layers.length - 1];
  if (top) { top.popped = true; top.close(); return; }
  rootHandler?.();
});

/** Register a panel while it is mounted. onClose is called when the user presses back. */
export function useBackLayer(onClose, { lockScroll = true } = {}) {
  const ref = useRef(onClose); ref.current = onClose;
  const layer = useRef(null);
  // Register during the first render (parents render before children, so nesting order is kept).
  if (!layer.current) {
    layer.current = { close: () => ref.current(), popped: false, lock: lockScroll };
    layers.push(layer.current);
    history.pushState({ nqLayer: layers.length }, '');
    if (lockScroll) document.body.style.overflow = 'hidden';
  }
  useEffect(() => () => {
    const l = layer.current, i = layers.indexOf(l); if (i >= 0) layers.splice(i, 1);
    if (!l.popped) { skip++; history.back(); }   // closed with ✕ / Save: remove its history step
    if (!layers.some(x => x.lock)) document.body.style.overflow = '';
  }, []);
}

/** A back-gesture step that is not a sheet (e.g. a selection mode): back leaves the mode, the page still scrolls. */
export function BackStep({ onBack }) { useBackLayer(onBack, { lockScroll: false }); return null; }

export const openLayers = () => layers.length;
export function onRootBack(fn) { rootHandler = fn; }
/** Add a history step without a panel (used for tabs and the exit guard). */
export function pushStep(state) { history.pushState(state, ''); }
