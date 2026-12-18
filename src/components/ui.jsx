/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";

// Renders text, turning [bracketed] placeholders into visibly marked spans.
export function T({ children }) {
  if (typeof children !== "string") return children;
  const parts = children.split(/(\[[^\]]+\])/g);
  return parts.map((p, i) =>
    /^\[[^\]]+\]$/.test(p) ? <span className="ph" key={i}>{p}</span> : <span key={i}>{p}</span>
  );
}

export function Chips({ items, violet = false }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((s) => (
        <span key={s} className={violet ? "chip chip-on-violet" : "chip"}>{s}</span>
      ))}
    </div>
  );
}

export function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export function ProjectLink({ to, children, className = "" }) {
  return <Link to={to} className={className}>{children}</Link>;
}
