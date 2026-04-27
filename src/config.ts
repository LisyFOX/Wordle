import { pickRandomItem } from "./utils"

export const DEFAULT_NOTIFICATION_TIMEOUT_IN_SECONDS = 5
export const NOTIFICATION_LIMIT = 3

export const TRY_AMOUNT = 6
export const WORD_LENGTH = 5

export const REVEAL_INTERVAL_IN_MS = 250

export type Language = "english" | "russian"
export type Dictionary = Record<Language, string[]>


export const LOCAL_DICTIONARY = {
  russian: [
    "песок",
    "камин",
    "доска",
    "земля"
  ]
} satisfies Partial<Dictionary>


export type WordleLanguage = {
  keyboard : string[]
  pickRandomWord : () => Promise<string>
  checkWord : (word : string) => Promise<string | null>
}

export type WordleLanguages = Record<Language, WordleLanguage>

export const LANGUAGES : WordleLanguages = {
  english: {
    keyboard: [
      "qwertyuiop",
      "asdfghjkl",
      "zxcvbnm"  
    ],
    pickRandomWord: async () => {
      return await fetch("https://random-words-api.kushcreates.com/api?language=en&words=1&type=lowercase&length=" + WORD_LENGTH)
        .then((response) => response.json())
        .then((response) => response[0].word)
    },
    checkWord: async (word : string) => {
      return await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + word)
        .then((response) => response.json())
        .then((response) => response[0].word)
        .catch((_) => null)
    }
  },
  russian: {
    keyboard: [
      "ёйцукенгшщзхъ",
      "фывапролджэ",
      "ячсмитьбю"
    ],
    pickRandomWord: async () => pickRandomItem(LOCAL_DICTIONARY.russian),
    checkWord: async (word : string) => {
      if (!LOCAL_DICTIONARY.russian.includes(word)) return null
      return word
    }
  }
}