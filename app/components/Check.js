"use client";
import { useState } from "react";

const questions = [
  {
    wrong: "I am working here since two years.",
    options: ["I am working here for two years.", "I have been working here for two years.", "I work here since two years."],
    answer: 1,
    why: "It started in the past and is still going on. Use “have been” + “for” with a length of time.",
  },
  {
    wrong: "We discussed about the problem.",
    options: ["We discussed the problem.", "We discussed on the problem.", "We did discuss about the problem."],
    answer: 0,
    why: "“Discuss” already means “talk about”, so “about” is extra.",
  },
  {
    wrong: "He is more taller than me.",
    options: ["He is more tall than me.", "He is tallest than me.", "He is taller than me."],
    answer: 2,
    why: "“Taller” already compares. Do not add “more”.",
  },
  {
    wrong: "Each of the students have a book.",
    options: ["Each of the student have a book.", "Each of the students has a book.", "Each of the students are having a book."],
    answer: 1,
    why: "“Each” means one by one, so the verb is singular: “has”.",
  },
];

export default function Check() {
  const [picked, setPicked] = useState({}); // { questionNumber: optionNumber }
  const done = Object.keys(picked).length;
  const score = questions.filter((q, i) => picked[i] === q.answer).length;

  return (
    <section id="check" className="sheet">
      <p className="code">Q.3 — Spot the correct sentence (4 marks)</p>
      <h2>Take the red pen test.</h2>
      <p className="lead">These mistakes are very common. Pick the right sentence and we will mark you on the spot.</p>

      <ol className="quiz">
        {questions.map((q, i) => {
          const chosen = picked[i];
          const marked = chosen !== undefined;
          return (
            <li key={q.wrong}>
              <p className="wrong">
                <s>{q.wrong}</s>
              </p>
              {q.options.map((text, j) => {
                const state = !marked ? "" : j === q.answer ? "right" : j === chosen ? "miss" : "dim";
                return (
                  <button
                    key={text}
                    className={`option ${state}`}
                    disabled={marked}
                    onClick={() => setPicked({ ...picked, [i]: j })}
                  >
                    <i>{"abc"[j]}</i>
                    {text}
                    {state === "right" && <b>✓</b>}
                    {state === "miss" && <b>✗</b>}
                  </button>
                );
              })}
              {marked && <p className="note">{q.why}</p>}
            </li>
          );
        })}
      </ol>

      <div className="total" role="status">
        {done < questions.length ? (
          <span>Attempted {done} of {questions.length}</span>
        ) : (
          <>
            <strong>{score}/{questions.length}</strong>
            <span className="note">
              {score === questions.length ? "Excellent! Now try it while speaking." : "Good try. These are quick to fix in class."}
            </span>
            <button className="redo" onClick={() => setPicked({})}>Try again</button>
          </>
        )}
      </div>
    </section>
  );
}
