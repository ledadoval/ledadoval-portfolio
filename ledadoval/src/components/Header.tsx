export default function Header() {
  return (
    <header>
      <nav aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#background">Background</a>
      </nav>
      <a className="wordmark" href="#top" aria-label="Lêda, home">
        LÊDA<i>.</i>
      </a>
      <div className="right-nav">
        <a href="#contact">Contact ↗</a>
      </div>
    </header>
  )
}
