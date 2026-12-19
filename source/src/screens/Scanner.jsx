import { useEffect, useRef, useState } from 'preact/hooks';
import { t as tr } from '../i18n/index.js';
import { Sheet } from '../ui.jsx';

/** Camera barcode scanning with the browser's BarcodeDetector (Chrome on Android). Manual entry always available. */
export function Scanner({ onCode, onClose }) {
  const video = useRef();
  const [err, setErr] = useState(null);
  const [manual, setManual] = useState('');
  useEffect(() => {
    let stream, stop = false;
    (async () => {
      if (!('BarcodeDetector' in window)) { setErr(tr('scan.noSupport')); return; }
      try {
        const det = new window.BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e'] });
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 } }, audio: false });
        video.current.srcObject = stream; await video.current.play();
        const loop = async () => {
          if (stop) return;
          try {
            const codes = await det.detect(video.current);
            const c = codes.find(x => /^\d{8,14}$/.test(x.rawValue));
            if (c) { navigator.vibrate?.(40); onCode(c.rawValue); return; }
          } catch {}
          setTimeout(loop, 180);
        };
        loop();
      } catch (e) { setErr(e.name === 'NotAllowedError' ? tr('scan.denied') : tr('scan.noCamera')); }
    })();
    return () => { stop = true; stream?.getTracks().forEach(t => t.stop()); };
  }, []);
  return (
    <Sheet title={tr('scan.title')} onClose={onClose}>
      {!err && <div class="scanframe"><video class="scan" ref={video} playsInline muted /></div>}
      {err && <div class="warnbox">{err}</div>}
      <div class="row" style={{ marginTop: 10, alignItems: 'flex-end' }}>
        <label class="f grow"><span>{tr('scan.type')}</span><input class="in" inputMode="numeric" value={manual} onInput={e => setManual(e.currentTarget.value.replace(/\D/g, ''))} /></label>
        <button class="btn primary" style={{ marginBottom: 10 }} disabled={manual.length < 8} onClick={() => onCode(manual)}>{tr('btn.use')}</button>
      </div>
    </Sheet>
  );
}
