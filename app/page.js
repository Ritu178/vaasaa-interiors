import { center, courses, results, bands, faqs } from "./content";
import { waLink } from "./whatsapp";
import { Seen, Circled } from "./components/Marks";
import Margin from "./components/Margin";
import Check from "./components/Check";
import Finder from "./components/Finder";
import Essay from "./components/Essay";
import CueCard from "./components/CueCard";
import Scribble from "./components/Scribble";
import Games from "./components/Games";
import { Logo, Stamp } from "./components/Brand";

export default function Home() {
  const showResults = results.length > 0; // the report card appears only when there are real results
  const address = [center.address, center.city].filter(Boolean).join(", ");

  return (
    <>
      <Margin showResults={showResults} />

      <header className="bar">
        <a href="#top" className="brand">
          <Logo />
          {center.name}
        </a>
        <nav>
          <a href="#courses">Courses</a>
          <a href="#check">Test yourself</a>
          <a href="#play">Games</a>
          <a href="#finder" className="btn small">Find my batch</a>
        </nav>
      </header>

      <main>
        <section id="top" className="sheet hero">
          <div className="paperhead code">
            <span>Roll No. ________</span>
            <span>{center.tagline}</span>
            <span>Time allowed: your future</span>
          </div>

          <Seen className="stampspot">
            <Stamp />
          </Seen>

          <Seen as="h1">
            I <span className="struck">hope</span> <span className="fix">will</span>
            <br />
            clear my exam.
          </Seen>

          <p className="lead">
            At <Circled>{center.name}</Circled> we mark every mistake, explain it, and practise until it stops coming back.
          </p>

          <div className="actions">
            <a href="#check" className="btn">Check my English (1 min)</a>
            <a href="#courses" className="link">See the courses ↓</a>
          </div>

          <p className="note aside">← start here. No sign up needed.</p>
          <p className="note hint">psst… take the red pen. Drag anywhere on this page.</p>
          <Scribble />
        </section>

        <Essay />

        <Check />

        <section id="courses" className="sheet">
          <p className="code">Q.4 — Choose your section</p>
          <h2>Three sections. One habit: practice.</h2>

          {courses.map((c) => (
            <article key={c.id} className="course">
              <Seen className="letter">{c.section}</Seen>
              <div>
                <h3>{c.name}</h3>
                <p>{c.line}</p>
                <p className="note">{c.note}</p>
              </div>
              <table>
                <tbody>
                  {c.parts.map(([part, detail]) => (
                    <tr key={part}>
                      <th scope="row">{part}</th>
                      <td>{detail}</td>
                    </tr>
                  ))}
                  <tr>
                    <th scope="row">Timings and fee</th>
                    <td>
                      {[c.timings, c.fee].filter(Boolean).join(", ") || (
                        <a href={waLink(`Hello ${center.name}, please share timings and fee for ${c.name}.`)} target="_blank" rel="noopener noreferrer">
                          Ask on WhatsApp
                        </a>
                      )}
                    </td>
                  </tr>
                </tbody>
              </table>
            </article>
          ))}
        </section>

        <CueCard />

        <Games />

        <Finder />

        <section id="scores" className="sheet">
          <p className="code">Q.8 — Know your score</p>
          <h2>What does your IELTS band mean?</h2>
          <ol className="bands">
            {bands.map(([band, meaning]) => (
              <li key={band}>
                <b>{band}</b>
                {meaning}
              </li>
            ))}
          </ol>
          <p className="note">Ask your college which band it needs, then aim for that.</p>
        </section>

        {showResults && (
          <section id="results" className="sheet">
            <p className="code">Q.9 — Report card</p>
            <h2>Marks our students earned.</h2>
            <table className="report">
              <thead>
                <tr><th>Student</th><th>Course</th><th>Score</th><th>Year</th></tr>
              </thead>
              <tbody>
                {results.map((r) => (
                  <tr key={`${r.student}-${r.course}-${r.year}`}>
                    <td>{r.student}</td><td>{r.course}</td><td className="score">{r.score}</td><td>{r.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        <section id="faq" className="sheet">
          <p className="code">Q.{showResults ? 10 : 9} — Short answers</p>
          <h2>Questions students ask.</h2>
          <div className="faq">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="visit" className="sheet visit">
          <p className="code">Q.{showResults ? 11 : 10} — Long answer: say hello</p>
          <h2>
            The next step is <Circled>a hello.</Circled>
          </h2>
          <p className="lead">Tell us your goal and we will suggest where to start.</p>
          {(address || center.phone || center.hours) && (
            <dl>
              {address && (<><dt>Address</dt><dd>{address}</dd></>)}
              {center.phone && (<><dt>Phone</dt><dd><a href={`tel:${center.phone.replace(/\s/g, "")}`}>{center.phone}</a></dd></>)}
              {center.hours && (<><dt>Open</dt><dd>{center.hours}</dd></>)}
            </dl>
          )}
          <p className="actions">
            <a className="btn wa" href={waLink()} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
          </p>
          <p className="end code">— End of question paper —</p>
        </section>
      </main>

      <footer className="foot">
        <p className="slogan">{center.slogan}</p>
        <ol>
          <li><b>Marked</b> Your practice work is checked line by line.</li>
          <li><b>Explained</b> You learn why it was wrong.</li>
          <li><b>Mastered</b> You practise until it stays right.</li>
        </ol>
        <div className="sign">
          <Logo size={72} />
          <p>
            <strong>{center.name}</strong>
            <span>{center.tagline}</span>
          </p>
          <Stamp />
        </div>
        <p className="code">© {new Date().getFullYear()} {center.name}</p>
      </footer>

      <a className="float" href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z" />
          <path d="M8.5 8.5c0 4 3 7 7 7l1-1.800-2.500-1.200-1 1c-1.500-.6-2.600-1.700-3.200-3.200l1-1L9.600 6.800Z" />
        </svg>
        <span>WhatsApp</span>
      </a>
    </>
  );
}
