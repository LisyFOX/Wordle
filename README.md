<div align="center">

<h2>Wordle</h2>
A game clone inspired by the original Wordle game by Josh Wardle.

<br>

<img src ="./readme_assets/preview.webp" width="95%">

</div>


## 💡 Overview
Wordle is a web-based game in which the player has 6 attempts to guess a 5-letter word. After each attempt, the game displays colored tiles that indicate which letters are correct and their positions respectively.


## 👩‍💻 Tech Stack

- **React**: UI library
- **TypeScript**: Type-safe JavaScript


## 📦 Getting Started
To get a local copy of this project up and running, follow these steps.

### 🚀 Prerequisites
- **Node.js** (version 18 or higher)
- **npm** or **yarn**

### 🛠️ Installation

1. **Clone the repository:**
    ```bash
    git clone https://github.com/LisyFOX/Wordle.git
    cd Wordle
    ```

2. **Install dependencies:**
    ```bash
    npm install
    ```

3. **Start the development server:**
    ```bash
    npm run dev
    ```

4. **Open your browser and visit:**
    ```
    http://localhost:5173
    ```

## 📖 Usage

### 🎯 How to Play
1. **Guess the Word:** Type a 5-letter word and press Enter
2. **Get Feedback:**
   - 🟢 Green: Letter is correct and in the right position
   - 🟡 Yellow: Letter is in the word but wrong position
   - ⚫ Gray: Letter is not in the word
3. **Win/Lose:** Guess the word in 6 tries or less to win!

### ⌨️ Controls
- **Type letters** to build your guess
- **Backspace** to remove letters
- **Enter** to submit your guess
- **Click keyboard buttons** for touch devices

## 🎨 Customization

### Adding New Languages
To add support for a new language:

1. Update `src/config.ts`:
   ```typescript
   export type Language = "english" | "russian" | "spanish"

   export const LANGUAGES: WordleLanguages = {
     // ... existing languages
     spanish: {
       keyboard: [
         "qwertyuiop",
         "asdfghjkl",
         "zxcvbnm"
       ],
       pickRandomWord: async () => {
         // Your word API logic
       },
       checkWord: async (word: string) => {
         // Your validation logic
       }
     }
   }
   ```

2. Add keyboard layout and dictionary validation

## 🧪 Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```