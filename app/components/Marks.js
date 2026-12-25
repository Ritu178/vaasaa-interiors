"use client";
import { useEffect, useRef, useState } from "react";

// Adds the class "seen" when the element scrolls into view.
// CSS uses that class to "draw" the red pen marks at the right moment.
export function Seen({ as: Tag = "span", className = "", children, ...rest }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          watcher.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    watcher.observe(ref.current);
    return () => watcher.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`${className} ${seen ? "seen" : ""}`} {...rest}>
      {children}
    </Tag>
  );
}

// A hand drawn red circle around some text.
export function Circled({ children }) {
  return (
    <Seen className="circled">
      {children}
      <svg viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength="1" d="M108 6C52 2 8 18 7 40s40 34 98 33 90-16 88-37S150 4 82 11" />
      </svg>
    </Seen>
  );
}
