import { useEffect, useState } from "react"
import { LANGUAGES, type Language } from "../config"
import type useNotifications from "./useNotifications"

export type GameState = "started" | "won" | "lost"

export type UseGameProps = {
  language: Language
  wordLength: number
  maxTries: number
  notificationActions: ReturnType<typeof useNotifications>["actions"]
}

export default function useGame({ language, wordLength, maxTries, notificationActions } : UseGameProps) {
  const notify = notificationActions.send
  const clearAllNotifications = notificationActions.clearAll

  const [gameState, setGameState] = useState<GameState>("started")

  const [guessedWord, setGuessedWord] = useState("")
  const [words, setWords] = useState<string[]>([])
  const [input, setInput] = useState("")

  const pickRandomWord = LANGUAGES[language].pickRandomWord
  const checkWord = LANGUAGES[language].checkWord

  useEffect(() => {
    restartGame()
  }, [])

  useEffect(() => {
    restartGame()
  }, [language])

  const restartGame = async () => {
    setGuessedWord(await pickRandomWord())
    setWords([])
    setInput("")
    setGameState("started")

    clearAllNotifications()
  }

  const endGame = () => {
    setGameState(words.includes(guessedWord) ? "won" : "lost")
  }

  useEffect(() => {
      if (gameState === "started") return notify({
        message: "Guess the word!",
      })

      const messagesMap : Record<Exclude<GameState, "started">, string> = {
        won: "You won!",
        lost: "You lost!",
      }

      notify({
        message: messagesMap[gameState],
        ...(gameState === "lost") && {
            description: guessedWord
        },
        timeout: 0
      })
  }, [gameState])

  const addLetter = (letter : string) => {
    if (gameState !== "started") return
    if (input.length >= wordLength) return

    setInput((prev) => prev + letter)
  }


  const submitGuess = async () => {
    if (gameState !== "started") return

    if (input.length !== wordLength) return notify({
      message: "You entered not enough letters!"
    })

    const isWordInDictionary = await checkWord(input)

    if (!isWordInDictionary) return notify({
      message: "There's no such word in dictionary!"
    })

    setWords((prev) => [...prev, input])
    setInput("")
  }

  useEffect(() => {
    if (!words.includes(guessedWord) && words.length !== maxTries) return
    endGame()
  }, [guessedWord, words])
  

  const removeLastLetter = () => {
    if (gameState !== "started") return

    setInput((prev) => prev.slice(0, -1))
  }

  return {
    gameState,
    guessedWord,
    words,
    input,
    actions: {
      restartGame,
      addLetter,
      submitGuess,
      removeLastLetter
    }
  }
}