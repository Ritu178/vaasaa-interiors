"use client";
import { useEffect, useRef, useState } from "react";

// A sample paragraph. Plain strings stay as they are; objects are mistakes that get corrected.
const essay = [
  "Nowadays, many ",
  { bad: "peoples are using", good: "people use", why: "“People” is already plural, and a general habit takes the simple present." },
  " ",
  { bad: "mobile phone", good: "mobile phones", why: "Speaking about phones in general, so use the plural." },
  ". ",
  { bad: "It have many advantage", good: "They have many advantages", why: "The subject, the verb and the noun must agree." },
  ". For example, we can talk with family members ",
  { bad: "which are living far", good: "who live far away", why: "Use “who” for people, not “which”." },
  ". However, some students ",
  { bad: "is wasting", good: "waste", why: "“Students” is plural, so “is” cannot follow it." },
  " their time on them. In my opinion, we should use them ",
  { bad: "in a limit", good: "in moderation", why: "“In moderation” is the natural phrase." },
  ".",
];
const total = essay.filter((part) => typeof part !== "string").length;

export default function Essay() {
  const ref = useRef(null);
  const [step, setStep] = useState(0); // how many mistakes are corrected so far

  // The section is very tall and its page stays stuck on screen.
  // The further you scroll through it, the more mistakes are corrected.
  useEffect(() => {
    const onScroll = () => {
      const box = ref.current.getBoundingClientRect();
      const progress = -box.top / (box.height - window.innerHeight);
      setStep(Math.max(0, Math.min(total, Math.floor(progress * (total + 1.5)))));
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(total);
      return;
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  let number = 0;
  const mistakes = essay.filter((part) => typeof part !== "string");

  return (
    <section id="essay" className="sheet essay" ref={ref}>
      <div className="stuck">
        <p className="code">Q.2 — A sample answer, on the examiner’s desk</p>
        <h2>Watch an essay get marked.</h2>
        <p className="script">
          {essay.map((part, i) => {
            if (typeof part === "string") return part;
            const fixed = number++ < step;
            return (
              <span key={i} className={fixed ? "fault fixed" : "fault"}>
                <span className="old">{part.bad}</span>
                <span className="new" aria-hidden={!fixed}>{part.good}</span>
              </span>
            );
          })}
        </p>
        <div className="meter" role="status">
          <strong>{step}/{total}</strong>
          <p className="note">{step === 0 ? "Keep scrolling. The red pen is coming." : mistakes[step - 1].why}</p>
        </div>
      </div>
    </section>
  );
}
