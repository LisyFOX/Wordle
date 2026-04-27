import { useLayoutEffect, useState } from 'react'
import { REVEAL_INTERVAL_IN_MS, TRY_AMOUNT, WORD_LENGTH } from '../../config'

export type BoardProps = {
  guessedWord : string
  words : string[]
  input : string
}

const evaluateCharGuess = (char : string, word : string, index : number) : "incorrect" | "correct" | "misplaced" => {
  const isInWord = word.includes(char)

  if (!isInWord) return "incorrect"
  if (word.indexOf(char) !== index) return "misplaced"

  return "correct"
}


const joinClasses = (...classes : (string | boolean)[]) : string => classes.filter((className) => (typeof className === "string")).join(" ")

function Board({ guessedWord, words, input } : BoardProps) {
  const [revealedIndex, setRevealedIndex] = useState(0)

  // useEffect on reveal causes tiles to flicker the revealed guesses for a one frame, because I suppose revealedIndex still !== 0 before the repaint triggers
  useLayoutEffect(() => {
    setRevealedIndex(0)
    
    const revealTimer = setInterval(() => {
      setRevealedIndex((prev) => {
        if (prev === (WORD_LENGTH - 1) * 2) clearInterval(revealTimer)
        return prev + 1
      })
    }, REVEAL_INTERVAL_IN_MS)

    return () => clearInterval(revealTimer)
  }, [words])
  
  //          0,1,2
  // reveal = 0,2,4
  // eval   = 1,3,5 
  // 0 -> reveal  char_1
  // 1 -> eval    char_1
  // 2 -> reveal  char_2
  // 3 -> eval    char_2

  // 0,1,2,3,4

  return (
    <div className="board">
      {words.map((word, wordIndex) => word.split("")
        .map((char, charIndex) => {
          const isLastWord = wordIndex === words.length - 1

          const isEvaluated = charIndex <= (revealedIndex - 1) / 2
          const shouldReveal = isLastWord && charIndex <= (revealedIndex / 2)
          
          const evaluatedClass = `tile--${evaluateCharGuess(char, guessedWord, charIndex)}`

          return (
            <div 
              key={"evaluated" + wordIndex + charIndex}
              className={joinClasses(
                "tile",
                isLastWord 
                  ? (isEvaluated
                      ? evaluatedClass
                      : "tile--placed tile--noanimate"
                  )
                  : evaluatedClass
              )}
              data-revealed={shouldReveal}
            >
              {char}
            </div>
          )
        })
      )}

      {input.split("")
        .map((char, index) => (
          <div key={"input" + index} className="tile tile--placed">
            {char}
          </div>)
        )
      }

      {Array.from(Array(((TRY_AMOUNT - words.length) * WORD_LENGTH) - input.length))
        .map((_, index) => <div key={"empty" + index} className="tile tile--empty"></div>)}

    </div>
  )
}

export default Board