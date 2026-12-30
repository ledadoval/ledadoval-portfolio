export default function Footer() {
  return (
    <footer id="contact">
      <h2>
        Written in the stars?
        <br />
        Let's find out.
      </h2>
      <p>I'm open to new opportunities. Let's talk.</p>
      <div className="contacts">
        <a href="mailto:ledadoval2002@gmail.com">Email ↗</a>
        <a href="https://linkedin.com/in/leda-do-val/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <a href="https://github.com/ledadoval" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Lêda do Val</span>
      </div>
    </footer>
  )
}
