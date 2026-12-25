"use client";
import { useEffect, useState } from "react";

const allStops = [
  ["top"],
  ["essay"],
  ["check"],
  ["courses"],
  ["speak"],
  ["play"],
  ["finder"],
  ["scores"],
  ["results"],
  ["faq"],
  ["visit"],
];

// Answer bubbles on the left edge. The bubble of the section you are reading gets filled.
export default function Margin({ showResults }) {
  // Leave out the results bubble when that section is hidden, then number the rest.
  const stops = allStops.filter(([id]) => id !== "results" || showResults);

  const [active, setActive] = useState("top");

  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    stops.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) watcher.observe(el);
    });
    return () => watcher.disconnect();
  }, [showResults]);

  return (
    <nav className="margin" aria-label="Page sections">
      {stops.map(([id], i) => (
        <a key={id} href={`#${id}`} className={active === id ? "on" : ""} aria-label={`Section ${i + 1}: ${id}`}>
          {i + 1}
        </a>
      ))}
    </nav>
  );
}
