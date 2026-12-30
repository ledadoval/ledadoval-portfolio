import { useState } from 'react'
import type { CSSProperties } from 'react'
import { pieces } from '../data/pieces'

export default function PiecesOfMe() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected = pieces.find((piece) => piece.id === selectedId)

  return (
    <div className="pieces" id="pieces">
      <div className="pieces-heading">
        <h3>Pieces of me.</h3>
        <p>Pick a fragment to discover a little more about me.</p>
      </div>
      <div className="pieces-layout">
        <div className="tiles" role="group" aria-label="Personal interests">
          {pieces.map((piece, index) => (
            <button
              key={piece.id}
              type="button"
              className="tile"
              data-piece={index}
              style={{ '--shape': piece.shape } as CSSProperties}
              aria-label={piece.label}
              aria-pressed={selectedId === piece.id}
              onClick={() => setSelectedId(piece.id)}
            >
              {piece.kind === 'stripe' ? (
                <span className="stripe" aria-hidden="true" />
              ) : (
                <span className={piece.kind === 'small' ? 'mark small' : 'mark'}>
                  {piece.mark}
                </span>
              )}
            </button>
          ))}
        </div>
        <div className="fact-panel" aria-live="polite" aria-atomic="true">
          <span className="eyebrow" id="piece-tag">{selected?.category ?? 'Little things'}</span>
          <p className="fact" id="piece-fact">
            {selected?.fact ?? 'A few interests and stories that make me, me.'}
          </p>
        </div>
      </div>
    </div>
  )
}
