/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";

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
