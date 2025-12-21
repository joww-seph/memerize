<p align="center">
  <img src="header1.PNG" alt="MemeRise Logo" width="300">
</p>

<h1 align="center">MemeRise</h1>

<p align="center">
  <strong>Turn your study notes into memorable memes!</strong><br>
  A fun, AI-powered mnemonic meme generator that helps you memorize anything.
</p>

---

## About

MemeRise is a web application that transforms boring lists and concepts into memorable mnemonic memes. Using AI, it generates clever sentences from the first letters of your items and pairs them with popular meme templates or AI-generated images.

## Features

- **30+ Meme Templates** - Choose from classic memes like Drake, Distracted Boyfriend, Expanding Brain, and Filipino meme favorites
- **AI-Powered Mnemonics** - Automatically generates funny, memorable sentences using Google's Gemini AI
- **AI Image Generation** - Creates custom illustrations when using the default template
- **Custom Meme Creator** - Upload your own images and add custom text
- **Instant Download** - Export your memes as PNG images

## Getting Started

### Prerequisites

- A modern web browser
- A [Google Gemini API key](https://aistudio.google.com/app/apikey)

### Installation

1. Clone or download this repository

2. Copy the config template and add your API key:
   ```bash
   cp config.example.js config.js
   ```

3. Edit `config.js` and replace `YOUR_GEMINI_API_KEY_HERE` with your actual Gemini API key:
   ```javascript
   const CONFIG = {
     GEMINI_API_KEY: 'your-actual-api-key-here'
   };
   ```

4. Open `index.html` in your browser

### Usage

1. Enter a title for your meme (e.g., "Planets of the Solar System")
2. Enter the items you want to memorize, separated by commas or new lines
3. Click "Select Template & Generate"
4. Choose a meme template
5. Download your mnemonic meme!

## Project Structure

```
memerise/
├── index.html          # Main application page
├── index.js            # Main application logic
├── custom.html         # Custom meme creator page
├── custom.js           # Custom meme creator logic
├── config.js           # API key configuration (gitignored)
├── config.example.js   # API key template
├── icon.png            # Favicon
├── header1.png         # Main logo
├── header2.png         # Custom page logo
├── loading.gif         # Loading animation
└── template*.jpg/png   # Meme templates
```

## Available Templates

| Template | Description |
|----------|-------------|
| AI Generated Magic | Creates a custom AI illustration |
| Distracted Boyfriend | Classic distraction meme |
| Drake Hotline Bling | Reject vs. approve format |
| Expanding Brain | Levels of enlightenment |
| Spiderman Pointing | Two similar things |
| Woman Yelling at Cat | Opposing viewpoints |
| Two Buttons | Difficult decisions |
| Car Exit Ramp | Alternative choices |
| Always Has Been | Surprising revelations |
| + 20 more Filipino meme templates! | |

## Technologies Used

- HTML5 Canvas for meme generation
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Google Gemini API](https://ai.google.dev/) for mnemonic generation
- [Pollinations AI](https://pollinations.ai/) for image generation

## License

This project is for educational purposes.

---

<p align="center">
  Made with fun for students everywhere
</p>
