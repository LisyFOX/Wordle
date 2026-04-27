import { useEffect, useState } from "react"
import type useGame from "./useGame"

export type UseKeyboardInputProps = Pick<ReturnType<typeof useGame>, "gameState" | "input" | "actions">

export default function useKeyboardInput({ gameState, input, actions } : UseKeyboardInputProps) {
  const [realKeysPressed, setRealKeysPressed] = useState<string[]>([])
  
  useEffect(() => {
    const handleKeyDown = (e : KeyboardEvent) => {
      const key = e.key.toLowerCase()

      if (!key.match(/[a-z]|[а-яё]/i)) return
      
      if (gameState !== "started") {
        if (key === "enter") return actions.restartGame()
        return
      }

      setRealKeysPressed((prev) => {
        setTimeout(() => {
          setRealKeysPressed((prev) => prev.slice(1))
        }, 150)

        return [...prev, key]
      })

      if (key === "backspace") return actions.removeLastLetter()
      if (key === "enter") return actions.submitGuess()

      if (key.length === 1) return actions.addLetter(key)
    }

    document.addEventListener("keydown", handleKeyDown)
  
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [input, gameState])

  return { realKeysPressed }
}