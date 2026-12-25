"use client";
import { useEffect, useState } from "react";
import VoiceCoach from "./VoiceCoach";

const cards = [
  ["Describe a teacher who helped you.", ["who the teacher was", "what they taught", "how they helped", "why you still remember it"]],
  ["Describe a place you would like to study in.", ["where it is", "what you know about it", "what you would study", "why you want to go there"]],
  ["Describe a skill you want to learn.", ["what the skill is", "how you would learn it", "how long it may take", "why it matters to you"]],
  ["Describe a day you felt proud.", ["when it was", "what happened", "who was with you", "why you felt proud"]],
  ["Describe a book or film you enjoyed.", ["what it was", "when you saw or read it", "what it was about", "why you enjoyed it"]],
];

// IELTS Speaking Part 2: 1 minute to prepare, then up to 2 minutes to speak.
const phases = { prep: { seconds: 60, label: "Prepare" }, speak: { seconds: 120, label: "Speak now" } };

export default function CueCard() {
  const [card, setCard] = useState(null);
  const [phase, setPhase] = useState("idle"); // idle, prep, speak, done
  const [left, setLeft] = useState(60);

  const start = (name) => {
    setPhase(name);
    setLeft(phases[name].seconds);
  };

  const draw = () => {
    setCard((old) => (old === null ? Math.floor(Math.random() * cards.length) : (old + 1) % cards.length));
    start("prep");
  };

  // Count down one second at a time, then move to the next phase.
  useEffect(() => {
    if (!phases[phase]) return;
    if (left === 0) {
      if (phase === "prep") start("speak");
      else setPhase("done");
      return;
    }
    const timer = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(timer);
  }, [phase, left]);

  const running = phases[phase];
  const part = running ? left / running.seconds : phase === "done" ? 0 : 1;
  const clock = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;

  return (
    <section id="speak" className="booth">
      <p className="code">Q.5 — Speaking test. Say it out loud.</p>
      <h2>Two minutes. One card. Go.</h2>

      <div className="stage">
        <div key={card ?? "back"} className={card === null ? "cue back" : "cue"}>
          {card === null ? (
            <p>Cue card<br />face down</p>
          ) : (
            <>
              <h3>{cards[card][0]}</h3>
              <p>You should say:</p>
              <ul>{cards[card][1].map((point) => <li key={point}>{point}</li>)}</ul>
            </>
          )}
        </div>

        <div className="timer">
          <div className="dial" role="timer">
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="45" />
              <circle cx="50" cy="50" r="45" pathLength="1" className="left" style={{ strokeDasharray: `${part} 1` }} />
            </svg>
            <strong>{phase === "done" ? "0:00" : clock}</strong>
          </div>
          <p className="phase" aria-live="polite">
            {running ? running.label : phase === "done" ? "Time is up. How did it go?" : "Ready?"}
          </p>
          <div className="actions">
            {phase === "prep" && <button className="btn" onClick={() => start("speak")}>Start speaking</button>}
            <button className={phase === "prep" ? "ghost" : "btn"} onClick={draw}>
              {card === null ? "Draw a card" : "New card"}
            </button>
          </div>
        </div>
      </div>

      {card !== null && (
        <VoiceCoach key={card} timeUp={phase === "done"} onStart={() => start("speak")} />
      )}
    </section>
  );
}
