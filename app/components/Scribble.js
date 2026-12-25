"use client";
import { useEffect, useRef, useState } from "react";

// Lets a visitor with a mouse or stylus draw on the first screen with a red pen.
// Finger touches are ignored, so scrolling on phones still works.
export default function Scribble() {
  const ref = useRef(null);
  const [used, setUsed] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const sheet = canvas.parentElement;
    const pen = canvas.getContext("2d");
    let drawing = false;

    const fit = () => {
      canvas.width = sheet.clientWidth;
      canvas.height = sheet.clientHeight;
      setUsed(false);
    };
    const point = (e) => {
      const box = canvas.getBoundingClientRect();
      return [e.clientX - box.left, e.clientY - box.top];
    };
    const down = (e) => {
      if (e.pointerType === "touch" || e.button !== 0 || e.target.closest("a, button")) return;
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
    window.addEventListener("resize", fit);
    return () => {
      sheet.removeEventListener("pointerdown", down);
      sheet.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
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
      {used && <button className="erase" onClick={clear}>Rub it out</button>}
    </>
  );
}
