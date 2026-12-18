/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";

// Lazy-loads the Three.js "agent graph" after first paint so the hero text renders first.
// variant "hero": lime graph on the dark hero tile, reacts to the cursor.
// variant "contact": faint ink graph on the lime contact tile, no cursor parallax.
export default function AgentGraph({ variant = "hero" }) {
  const hostRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    let cancelled = false;
    let dispose = null;
    let idleId = null;
    let timerId = null;

    const load = () => {
      import("./agentGraphScene")
        .then(({ mountAgentGraph }) => {
          if (cancelled) return;
          try {
            dispose = mountAgentGraph(host, variant, () => setReady(true));
          } catch {
            // WebGL unavailable: leave the plain tile background.
          }
        })
        .catch(() => {});
    };
    const schedule = () => {
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(load, { timeout: 1500 });
      else timerId = window.setTimeout(load, 200);
    };

    // Only load when the tile is near the viewport (the contact tile is far down the page).
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          if (document.readyState === "complete") schedule();
          else window.addEventListener("load", schedule, { once: true });
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(host);

    return () => {
      cancelled = true;
      io.disconnect();
      window.removeEventListener("load", schedule);
      if (idleId !== null && "cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
      if (timerId !== null) window.clearTimeout(timerId);
      if (dispose) dispose();
    };
  }, [variant]);

  return (
    <div
      ref={hostRef}
      className={`agent-graph agent-graph-${variant}${ready ? " is-ready" : ""}`}
      aria-hidden="true"
    />
  );
}
