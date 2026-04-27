import { useEffect, useState } from 'react'
import Button from '../common/Button'
import { TRY_AMOUNT } from '../../config'
import { joinClasses } from '../../utils'

export type HelpModalProps = {
  onClose : () => void
}

function HelpModal({ onClose } : HelpModalProps) {
  const [isEvaluated, setEvaluated] = useState(false)

  useEffect(() => {
    setTimeout(() => setEvaluated(true), 500)
  }, [])

  return (
    <div 
      className="modal-wrapper"
      id="wrapper"
      onClick={(e : React.MouseEvent<HTMLDivElement>) => {
        const wrapper = e.target as HTMLDivElement

        if (wrapper.id !== "wrapper") return
        onClose && onClose()
      }}
    >
      <div className="modal">
        <div className="modal__header">
          <p>How to play</p>
          <Button 
            onPress={onClose}
          >
            X
          </Button>
        </div>
        <div className="modal__content">
          <p>Guess the word in {TRY_AMOUNT} tries!</p>
          <ul>
            <li>Each guess must be a valid 5-letter word.</li>
            <li>The color of the tiles will change to show how close your guess was to the word.</li>
          </ul>
          <p>Examples</p>

          <div className="help-modal__word">
            <div className={joinClasses("tile tile--small", isEvaluated ? "tile--correct" : "tile--empty")} data-revealed="true">W</div>
            <div className="tile tile--small tile--empty">O</div>
            <div className="tile tile--small tile--empty">R</div>
            <div className="tile tile--small tile--empty">L</div>
            <div className="tile tile--small tile--empty">D</div>
          </div>

          <p><b>W</b> is in the word and in the correct spot.</p>

          <div className="help-modal__word">
            <div className="tile tile--small tile--empty">L</div>
            <div className={joinClasses("tile tile--small", isEvaluated ? "tile--misplaced" : "tile--empty")} data-revealed="true">I</div>
            <div className="tile tile--small tile--empty">G</div>
            <div className="tile tile--small tile--empty">H</div>
            <div className="tile tile--small tile--empty">T</div>
          </div>


          <p><b>I</b> is in the word but in the wrong spot.</p>

          <div className="help-modal__word">
            <div className="tile tile--small tile--empty">R</div>
            <div className="tile tile--small tile--empty">O</div>
            <div className="tile tile--small tile--empty">G</div>
            <div className={joinClasses("tile tile--small", isEvaluated ? "tile--incorrect" : "tile--empty")} data-revealed="true">U</div>
            <div className="tile tile--small tile--empty">E</div>
          </div>


          <p><b>U</b> is not in the word in any spot.</p>
        </div>
      </div>
    </div>
  )
}

export default HelpModal