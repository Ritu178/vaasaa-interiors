"use client";
import { useState } from "react";
import { makeRecognition } from "./speech";

const shuffle = (list) => [...list].map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map((p) => p[1]);
const pictures = [["🐘", "elephant"], ["🍎", "apple"], ["🚲", "bicycle"], ["☂️", "umbrella"], ["🦋", "butterfly"], ["🚀", "rocket"], ["🍌", "banana"], ["🐢", "turtle"]];
const opposites = [["hot", "cold"], ["big", "small"], ["fast", "slow"], ["happy", "sad"], ["open", "close"], ["up", "down"]];

/* Game 1: see a picture, say its name (or tap it). */
function SayIt() {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("Say the name of the picture, or tap the word.");
  const [hearing, setHearing] = useState(false);
  const [choices, setChoices] = useState(() => ["apple", "elephant", "rocket"]);
  const [picture, word] = pictures[round % pictures.length];

  const win = () => {
    const next = pictures[(round + 1) % pictures.length][1];
    const others = shuffle(pictures.map((p) => p[1]).filter((w) => w !== next)).slice(0, 2);
    setChoices(shuffle([next, ...others]));
    setRound(round + 1);
    setScore(score + 1);
    setMessage(`Yes! It was “${word}”. ⭐`);
  };

  const listen = () => {
    const listener = makeRecognition();
    if (!listener) return setMessage("This browser cannot listen. Tap the word instead.");
    listener.maxAlternatives = 5;
    listener.onresult = (e) => {
      const said = [...e.results[0]].map((a) => a.transcript.toLowerCase());
      if (said.some((s) => s.includes(word))) win();
      else setMessage(`I heard “${said[0]}”. Try once more!`);
    };
    listener.onerror = () => setMessage("I could not hear you. Check the microphone, or tap the word.");
    listener.onend = () => setHearing(false);
    setHearing(true);
    setMessage("Listening…");
    listener.start();
  };

  return (
    <div className="game">
      <p className="picture" role="img" aria-label="Picture to name">{picture}</p>
      <button className="btn" onClick={listen} disabled={hearing}>{hearing ? "Listening…" : "🎤 Say it"}</button>
      <div className="choices">
        {choices.map((c) => (
          <button key={c} className="tile" onClick={() => (c === word ? win() : setMessage("Not that one. Look again!"))}>{c}</button>
        ))}
      </div>
      <p className="note" role="status">{message}</p>
      <p className="points">Stars: {score}</p>
    </div>
  );
}

/* Game 2: put the letters in order. */
function WordBuilder() {
  const words = ["school", "friend", "answer", "garden", "planet", "teacher", "library"];
  const [round, setRound] = useState(0);
  const [letters, setLetters] = useState(["l", "o", "h", "c", "s", "o"]);
  const [picked, setPicked] = useState([]); // positions of tapped letters
  const word = words[round % words.length];
  const built = picked.map((i) => letters[i]).join("");
  const full = picked.length === letters.length;

  const next = () => {
    const w = words[(round + 1) % words.length];
    let mixed = shuffle([...w]);
    if (mixed.join("") === w) mixed = mixed.reverse();
    setLetters(mixed);
    setRound(round + 1);
    setPicked([]);
  };

  return (
    <div className="game">
      <p className="built">{built || "_ ".repeat(word.length)}</p>
      <div className="choices">
        {letters.map((letter, i) => (
          <button key={`${round}-${i}`} className="tile" disabled={picked.includes(i)} onClick={() => setPicked([...picked, i])}>{letter}</button>
        ))}
      </div>
      <p className="note" role="status">{!full ? "Tap the letters to spell a word." : built === word ? "Correct! ⭐" : "Almost! Try again."}</p>
      <div className="choices">
        <button className="ghost" onClick={() => setPicked([])}>Clear</button>
        <button className="ghost" onClick={next}>Next word</button>
      </div>
    </div>
  );
}

/* Game 3: flip two cards and find opposite words. */
function Opposites() {
  const deck = () => shuffle(opposites.flatMap((pair, id) => pair.map((word) => ({ word, id }))));
  const [cards, setCards] = useState(() => opposites.flatMap((pair, id) => pair.map((word) => ({ word, id }))));
  const [open, setOpen] = useState([]);
  const [found, setFound] = useState([]);
  const [moves, setMoves] = useState(0);
  const [started, setStarted] = useState(false);

  const restart = () => {
    setCards(deck());
    setOpen([]);
    setFound([]);
    setMoves(0);
    setStarted(true);
  };

  const flip = (i) => {
    if (open.length === 2 || open.includes(i) || found.includes(cards[i].id)) return;
    const now = [...open, i];
    setOpen(now);
    if (now.length < 2) return;
    setMoves(moves + 1);
    const match = cards[now[0]].id === cards[now[1]].id;
    setTimeout(() => {
      if (match) setFound((f) => [...f, cards[i].id]);
      setOpen([]);
    }, 800);
  };

  if (!started) return <div className="game"><p className="note">Find the pairs, like “hot” and “cold”.</p><button className="btn" onClick={restart}>Shuffle and play</button></div>;

  return (
    <div className="game">
      <div className="memory">
        {cards.map((card, i) => {
          const shown = open.includes(i) || found.includes(card.id);
          return (
            <button key={i} className={`tile ${shown ? "shown" : ""}`} onClick={() => flip(i)} aria-label={shown ? card.word : `Hidden card ${i + 1}`}>
              {shown ? card.word : "?"}
            </button>
          );
        })}
      </div>
      <p className="note" role="status">{found.length === opposites.length ? `All pairs found in ${moves} moves! ⭐` : `Moves: ${moves}`}</p>
      <button className="ghost" onClick={restart}>Start again</button>
    </div>
  );
}

/* Game 4: parent against child. The child gets easier sums, so the race is fair. */
const sum = (grown) => {
  const rand = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
  const a = grown ? rand(12, 29) : rand(1, 10);
  const b = grown ? rand(3, 9) : rand(1, 10);
  const answer = grown ? a * b : a + b;
  return { text: `${a} ${grown ? "×" : "+"} ${b}`, answer, choices: shuffle([answer, answer + (grown ? b : 1), answer - (grown ? 10 : 2)]) };
};

function Duel() {
  const [sums, setSums] = useState(null);
  const [score, setScore] = useState([0, 0]);
  const names = ["Child", "Parent"];
  const winner = score.findIndex((s) => s === 5);

  const start = () => {
    setSums([sum(false), sum(true)]);
    setScore([0, 0]);
  };

  const answer = (player, value) => {
    if (value === sums[player].answer) setScore((s) => s.map((v, i) => (i === player ? v + 1 : v)));
    setSums((old) => old.map((q, i) => (i === player ? sum(player === 1) : q)));
  };

  if (!sums) return <div className="game"><p className="note">Sit together. Both play at the same time. First to 5 wins!</p><button className="btn" onClick={start}>Start the race</button></div>;

  return (
    <div className="game">
      {winner >= 0 && <p className="built" role="status">🏆 {names[winner]} wins!</p>}
      <div className="duel">
        {names.map((name, player) => (
          <div key={name}>
            <h3>{name}: {score[player]}</h3>
            {winner < 0 && (
              <>
                <p className="built">{sums[player].text}</p>
                <div className="choices">
                  {sums[player].choices.map((c) => <button key={c} className="tile" onClick={() => answer(player, c)}>{c}</button>)}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
      <button className="ghost" onClick={start}>Restart</button>
    </div>
  );
}

const games = [["Say the picture", SayIt], ["Word builder", WordBuilder], ["Opposite pairs", Opposites], ["Parent vs child", Duel]];

export default function Games() {
  const [current, setCurrent] = useState(0);
  const Game = games[current][1];
  return (
    <section id="play" className="sheet play">
      <p className="code">Q.6 — Break time</p>
      <h2>Play together.</h2>
      <p className="lead">Small games for children and parents. Words, listening and quick maths.</p>
      <div className="tabs">
        {games.map(([name], i) => (
          <button key={name} aria-pressed={current === i} onClick={() => setCurrent(i)}>{name}</button>
        ))}
      </div>
      <Game key={current} />
    </section>
  );
}
