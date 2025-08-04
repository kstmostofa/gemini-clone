# Gemini Clone - AI Chat Assistant

A modern, responsive chat interface inspired by Google's Gemini AI, built with Next.js 15, React 19, and Tailwind CSS.

## ✨ Features

- **Modern UI Design**: Clean, responsive interface with glass-morphism effects
- **Dark Mode Support**: Automatic dark mode based on system preferences
- **Real-time Chat**: Seamless conversation with Google's Gemini AI
- **Message Bubbles**: Distinctive styling for user and AI messages with timestamps
- **Loading States**: Elegant loading animations while AI responds
- **Suggestion Cards**: Pre-built prompts to get users started
- **Auto-scroll**: Smooth scrolling to latest messages
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Security**: API keys stored securely in environment variables
- **Error Handling**: Robust error handling with user-friendly messages

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- A Google AI Studio API key

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd gemini-clone
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory:
```
GEMINI_API_KEY=your_api_key_here
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Frontend**: React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **AI Integration**: Google Generative AI (@google/generative-ai)
- **Fonts**: Geist Sans & Geist Mono

## 🎨 Design Features

### Modern Interface
- Clean, minimalist design inspired by Google's Gemini
- Gradient backgrounds and glass-morphism effects
- Smooth animations and transitions
- Custom scrollbar styling

### Responsive Layout
- Mobile-first design approach
- Adaptive grid layout for suggestion cards
- Flexible message bubbles that work on all screen sizes

### Dark Mode
- Automatic detection of system preferences
- Smooth transitions between light and dark themes
- Consistent styling across all components

## 📁 Project Structure

```
src/
├── app/
│   ├── api/chat/route.ts     # Gemini API integration
│   ├── globals.css           # Global styles and animations
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main chat interface
└── components/
    ├── LoadingIndicator.tsx  # Loading animation component
    ├── MessageBubble.tsx     # Individual message component
    └── SuggestionCard.tsx    # Suggestion prompt component
```

## 🔒 Security

- API keys are stored in environment variables
- Input validation on both client and server
- Error boundaries to prevent crashes
- Secure API endpoints with proper error handling

## 🚀 Deployment

The app can be deployed on Vercel, Netlify, or any platform that supports Next.js:

```bash
npm run build
npm start
```

Remember to set your `GEMINI_API_KEY` environment variable in your deployment platform.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Google AI for the Gemini API
- Vercel for the Next.js framework
- The React and Tailwind CSS communities
