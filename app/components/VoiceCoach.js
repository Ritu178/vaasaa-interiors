"use client";
import { useEffect, useRef, useState } from "react";
import { makeRecognition } from "./speech";

const fillers = /\b(um+|uh+|hmm+|you know|i mean|basically|actually)\b/gi;

// Listens while the student speaks: live sound bars, live words and playback.
export default function VoiceCoach({ onStart, timeUp }) {
  const [state, setState] = useState("off"); // off, on, finished
  const [words, setWords] = useState("");
  const [live, setLive] = useState("");
  const [audio, setAudio] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [problem, setProblem] = useState("");
  const bars = useRef(null);
  const stopRef = useRef(() => {});

  const start = async () => {
    setProblem("");
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setProblem("I cannot hear you. Allow the microphone in your browser, then try again.");
      return;
    }

    // 1. Sound bars that jump with the voice.
    const context = new AudioContext();
    const analyser = context.createAnalyser();
    analyser.fftSize = 64;
    context.createMediaStreamSource(stream).connect(analyser);
    const levels = new Uint8Array(analyser.frequencyBinCount);
    let frame;
    const paint = () => {
      analyser.getByteFrequencyData(levels);
      [...(bars.current?.children ?? [])].forEach((bar, i) => {
        bar.style.height = `${8 + (levels[i] / 255) * 92}%`;
      });
      frame = requestAnimationFrame(paint);
    };
    paint();

    // 2. Recording, kept only on this device, so the student can listen back.
    const recorder = new MediaRecorder(stream);
    const chunks = [];
    recorder.ondataavailable = (e) => chunks.push(e.data);
    recorder.onstop = () => setAudio(URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType })));
    recorder.start();

    // 3. Words on screen.
    const listener = makeRecognition();
    let listening = true;
    if (listener) {
      listener.continuous = true;
      listener.interimResults = true;
      listener.onresult = (e) => {
        let pending = "";
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const text = e.results[i][0].transcript;
          if (e.results[i].isFinal) setWords((old) => `${old} ${text}`.trim());
          else pending += text;
        }
        setLive(pending);
      };
      listener.onerror = (e) => {
        if (e.error !== "no-speech" && e.error !== "aborted") {
          listening = false;
          setProblem("Live words are not available right now, but your voice is still being recorded.");
        }
      };
      // The browser stops listening after a pause, so start it again.
      listener.onend = () => listening && listener.start();
      listener.start();
    } else {
      setProblem("This browser cannot show your words. Use Chrome or Edge for that. Recording still works.");
    }

    const began = Date.now();
    const clock = setInterval(() => setSeconds(Math.round((Date.now() - began) / 1000)), 500);

    stopRef.current = () => {
      stopRef.current = () => {};
      listening = false;
      listener?.stop();
      if (recorder.state !== "inactive") recorder.stop();
      stream.getTracks().forEach((track) => track.stop());
      cancelAnimationFrame(frame);
      context.close();
      clearInterval(clock);
      setLive("");
      setState("finished");
    };

    setWords("");
    setAudio("");
    setSeconds(0);
    setState("on");
    onStart();
  };

  useEffect(() => {
    if (timeUp) stopRef.current();
  }, [timeUp]);

  // Switch the microphone off if the card changes or the page closes.
  useEffect(() => () => stopRef.current(), []);

  const count = words ? words.split(/\s+/).length : 0;
  const pace = seconds > 5 ? Math.round((count / seconds) * 60) : 0;

  return (
    <div className="coach">
      {state === "on" ? (
        <button className="btn" onClick={() => stopRef.current()}>Stop and see my talk</button>
      ) : (
        <button className="btn mic" onClick={start}>
          {state === "finished" ? "🎤 Try again" : "🎤 Speak and let me listen"}
        </button>
      )}
      {problem && <p className="warn" role="alert">{problem}</p>}

      {state === "on" && (
        <div className="bars" ref={bars} aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => <i key={i} />)}
        </div>
      )}

      {state !== "off" && (
        <>
          <p className="heard" aria-live="polite">
            {words} <span>{live}</span>
            {!words && !live && (state === "on" ? "Start talking. Your words will appear here." : "No words were caught.")}
          </p>
          <ul className="stats">
            <li><b>{count}</b> words</li>
            <li><b>{pace || "–"}</b> words a minute</li>
            <li><b>{(words.match(fillers) || []).length}</b> filler words</li>
          </ul>
        </>
      )}
      {state === "finished" && audio && <audio controls src={audio} />}

      <p className="small">
        Your recording stays on this device. To show your words, the browser may send your voice to its speech service.
        Children should ask a parent first.
      </p>
    </div>
  );
}
