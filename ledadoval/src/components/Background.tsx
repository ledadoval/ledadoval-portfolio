import PiecesOfMe from './PiecesOfMe'
import Toolbox from './Toolbox'

export default function Background() {
  return (
    <section id="background" aria-labelledby="background-title">
      <div className="background-head">
        <h2 id="background-title">Background.</h2>
        <p>
          I found programming while studying Materials Engineering. Since then:
          a degree in Systems Analysis and Development, studies in Information Systems,
          experience in marketing, and a growing love for data.
        </p>
      </div>
      <Toolbox />
      <PiecesOfMe />
    </section>
  )
}
