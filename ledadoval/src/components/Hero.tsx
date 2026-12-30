function Orbit() {
  return (
    <div className="orbit" aria-hidden="true">
      <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.15">
        <circle cx="100" cy="100" r="66" />
        <ellipse cx="100" cy="100" rx="96" ry="34" transform="rotate(-35 100 100)" />
        <path
          d="M100 52 Q108 92 140 100 Q108 108 100 148 Q92 108 60 100 Q92 92 100 52Z"
          fill="currentColor"
        />
        <circle cx="40" cy="40" r="3" fill="currentColor" />
        <circle cx="160" cy="148" r="3" fill="currentColor" />
      </svg>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <p className="intro">
        I'm a multidisciplinary developer exploring the intersection of technology,
        creativity and human experiences.
      </p>
      <div className="hero-main">
        <h1 id="hero-title">
          Made of curiosity.
          <br />
          Built with code.
        </h1>
        <Orbit />
      </div>
      <div className="hero-bottom">
        <span className="meta">Development · Data · SEO</span>
        <a className="underline" href="#work">Explore ↓</a>
      </div>
    </section>
  )
}
