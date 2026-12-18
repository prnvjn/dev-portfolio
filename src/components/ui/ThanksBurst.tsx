import { useEffect, useRef, useState } from "react";

// Lazy-loads the Three.js thank-you burst (its own chunk, shared with the hero's three code).
// Plays once for about 2.5s, then disposes itself. Reduced motion shows one static frame.
export default function ThanksBurst() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    let cancelled = false;
    let dispose: (() => void) | null = null;

    import("../../three/thanksBurstScene")
      .then(({ mountThanksBurst }) => {
        if (cancelled) return;
        try {
          dispose = mountThanksBurst(host, () => setReady(true));
        } catch {
          // WebGL unavailable: leave the plain tile background.
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      if (dispose) dispose();
    };
  }, []);

  return <div ref={hostRef} className={`thanks-burst${ready ? " is-ready" : ""}`} aria-hidden="true" />;
}
