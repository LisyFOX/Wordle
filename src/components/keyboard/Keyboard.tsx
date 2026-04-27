import { LANGUAGES, type Language } from '../../config'

export type KeyboardProps = {
  realKeysPressed : string[]
  language : Language
  onEnterPressed : () => void
  onBackspacePressed : () => void
  onLetterPressed : (key : string) => void
}


function Keyboard({ realKeysPressed, language, onEnterPressed, onBackspacePressed, onLetterPressed } : KeyboardProps) {

  return (
    <div className="keyboard">
      {LANGUAGES[language].keyboard.map((row, index, arr) => (
        <div
          key={row}
          className="keyboard__row"
        >
          {index === arr.length - 1 && 
            <button 
              key={"enter"} 
              onClick={() => onEnterPressed()} 
              className="keyboard__key keyboard__key--long" 
              data-pressed={realKeysPressed.includes("enter")}
            >
              Enter
            </button>
          }

          {row.split("").map((key) => (
            <button 
              key={key} 
              onClick={() => onLetterPressed(key)} 
              className="keyboard__key"
              data-pressed={realKeysPressed.includes(key)}
            >
              {key}
            </button>
          ))}

          {index === arr.length - 1 && 
            <button 
              key={"backspace"} 
              onClick={() => onBackspacePressed()} 
              className="keyboard__key"
              data-pressed={realKeysPressed.includes("backspace")}
            >
              ⌫
            </button>
          }
        </div>
        )
      )}
    </div>
  )
}

export default Keyboard