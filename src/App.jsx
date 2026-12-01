import React from "react";

const ArrowUpRight = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 20 20"
    fill="none"
    className="arrow-icon"
  >
    <path
      d="M4.5 15.5 15 5m0 0H6m9 0v9"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function App() {
  return (
    <main className="page-shell">
      <nav className="nav-bar" aria-label="Main navigation">
        <a className="wordmark" href="#home" aria-label="First Project home">
          <span className="wordmark-mark" aria-hidden="true">
            f.
          </span>
          <span>first project</span>
        </a>
        <a className="nav-link" href="mailto:hello@firstproject.studio">
          Say hello <ArrowUpRight />
        </a>
      </nav>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" />
            A fresh start looks good on you
          </p>
          <h1 id="hero-title">
            Make room
            <br />
            for <span className="highlight">what’s next.</span>
          </h1>
          <p className="hero-description">
            Big ideas begin somewhere. This is your somewhere — a little space
            to dream it up, make it real, and see where it takes you.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="mailto:hello@firstproject.studio">
              Start your first project <ArrowUpRight />
            </a>
            <span className="note">No pressure. Just possibility.</span>
          </div>
        </div>

        <div
          className="hero-art"
          role="img"
          aria-label="Abstract illustration of a new idea taking shape"
        >
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="sun-disc">
            <span className="sun-core" />
          </div>
          <span className="spark spark-one">✳</span>
          <span className="spark spark-two">✳</span>
          <span className="spark spark-three">✦</span>
          <div className="idea-card">
            <span className="card-kicker">YOUR NEXT CHAPTER</span>
            <span className="card-title">It starts<br />with an idea.</span>
            <span className="card-foot">
              <span className="card-dot" />
              Made for what’s next
            </span>
          </div>
          <span className="art-caption">001 — THE BEGINNING</span>
        </div>

        <div className="hero-bottom">
          <span>CURIOUS BY NATURE. BUILT FOR WHAT’S NEXT.</span>
          <a href="#about">Scroll to explore <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section className="about" id="about">
        <span className="about-index">A NOTE TO YOUR FUTURE SELF</span>
        <p>
          You don’t need it all figured out.
          <br />
          <span>Just the courage to begin.</span>
        </p>
        <span className="about-star" aria-hidden="true">✳</span>
      </section>
    </main>
  );
}

export default App;
