import { useState } from 'react'
import './App.css'
import Keyboard from './components/keyboard/Keyboard'
import Board from './components/board/Board'
import Select from './components/common/Select'
import HelpModal from './components/modals/HelpModal'
import { LANGUAGES, TRY_AMOUNT, WORD_LENGTH, type Language } from './config'
import Overlay from './components/Overlay'
import Button from './components/common/Button'
import useNotifications from './hooks/useNotifications'
import useGame from './hooks/useGame'
import useKeyboardInput from './hooks/useKeyboardInput'

function App() {
  const [language, setLanguage] = useState<Language>("english")
  
  const { 
    notifications, 
    actions: notificationActions
  } = useNotifications()
  
  const { gameState, guessedWord, words, input, actions } = useGame({ 
    language, 
    wordLength: WORD_LENGTH, 
    maxTries: TRY_AMOUNT, 
    notificationActions
  })

  const { realKeysPressed } = useKeyboardInput({ gameState, input, actions })

  const [isHelpOpened, setIsHelpOpened] = useState(false)
  
  return (
    <>
      {isHelpOpened && <HelpModal onClose={() => setIsHelpOpened(false)}></HelpModal>}

      <header>
        <Select<Language>
          value={language}
          items={Object.keys(LANGUAGES) as Language[]} 
          onSelectionChange={(value) => setLanguage(value)} 
        />

        <Button 
          variant="elevated" 
          onPress={() => setIsHelpOpened(true)}
        >
          ?
        </Button>
      </header>
      <main>
        <Overlay
          notifications={notifications}
          gameState={gameState}
          onGameRestartPress={actions.restartGame}
        />
        
        <Board 
          guessedWord={guessedWord}
          words={words}
          input={input}
        />

        <Keyboard
          realKeysPressed={realKeysPressed}
          language={language}
          onBackspacePressed={actions.removeLastLetter}
          onEnterPressed={actions.submitGuess}
          onLetterPressed={actions.addLetter}
        />
      </main>
      <footer>
        <p>Wordle, made by Maksim Krasilnikov</p>
      </footer>
    </>
  )
}

export default App
