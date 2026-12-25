"use client";
import { useEffect, useRef, useState } from "react";

// Lets a visitor draw on the first screen with a red pen.
// A mouse or stylus can draw at any time. A finger draws only after tapping the pen button,
// because a finger drag normally scrolls the page.
export default function Scribble() {
  const ref = useRef(null);
  const [used, setUsed] = useState(false);
  const [fingerOn, setFingerOn] = useState(false);
  const finger = useRef(false); // the same value, readable inside the event handlers

  const toggleFinger = () => {
    finger.current = !fingerOn;
    // "none" stops the page from scrolling while the finger is drawing
    ref.current.parentElement.style.touchAction = fingerOn ? "" : "none";
    setFingerOn(!fingerOn);
  };

  useEffect(() => {
    const canvas = ref.current;
    const sheet = canvas.parentElement;
    const pen = canvas.getContext("2d");
    let drawing = false;

    const fit = () => {
      // Phones fire "resize" when the address bar hides. Do not wipe the drawing for that.
      if (canvas.width === sheet.clientWidth && canvas.height === sheet.clientHeight) return;
      canvas.width = sheet.clientWidth;
      canvas.height = sheet.clientHeight;
      setUsed(false);
    };
    const point = (e) => {
      const box = canvas.getBoundingClientRect();
      return [e.clientX - box.left, e.clientY - box.top];
    };
    const down = (e) => {
      if ((e.pointerType === "touch" && !finger.current) || e.button !== 0 || e.target.closest("a, button")) return;
      e.preventDefault(); // stops text getting selected while drawing
      drawing = true;
      pen.strokeStyle = "#c8231c";
      pen.lineWidth = 3;
      pen.lineCap = pen.lineJoin = "round";
      pen.beginPath();
      pen.moveTo(...point(e));
      setUsed(true);
    };
    const move = (e) => {
      if (!drawing) return;
      pen.lineTo(...point(e));
      pen.stroke();
    };
    const up = () => (drawing = false);

    fit();
    sheet.addEventListener("pointerdown", down);
    sheet.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    window.addEventListener("resize", fit);
    return () => {
      sheet.removeEventListener("pointerdown", down);
      sheet.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("resize", fit);
    };
  }, []);

  const clear = () => {
    ref.current.getContext("2d").clearRect(0, 0, ref.current.width, ref.current.height);
    setUsed(false);
  };

  return (
    <>
      <canvas ref={ref} className="ink" aria-hidden="true" />
      <button className="pen" aria-pressed={fingerOn} onClick={toggleFinger}>
        {fingerOn ? "✓ Done, let me scroll" : "✏️ Draw with your finger"}
      </button>
      {used && <button className="erase" onClick={clear}>Rub it out</button>}
    </>
  );
}
