# AllyMate — Your AI Friend

**Created:** October 20, 2025

## Overview
AllyMate is an intelligent web-based chat application designed to provide emotional support for young adults experiencing loneliness, stress, boredom, or other emotions. The app uses OpenAI's GPT-5 to deliver natural, empathetic conversations that understand user emotions and intent. It features a calming pastel design with gender-neutral AI responses.

## Project Structure
```
├── index.html      # Main HTML structure with welcome screen and chat interface
├── style.css       # Pastel-themed styling with responsive design
├── script.js       # Frontend chat logic and API communication
├── server.js       # Express backend with OpenAI integration
├── package.json    # Node.js dependencies
└── replit.md       # Project documentation
```

## Features Implemented
- **Welcome Screen**: Optional nickname input for personalization
- **Chat Interface**: Clean, scrollable chat window with rounded message bubbles
- **AI-Powered Responses**: OpenAI GPT-5 generates natural, empathetic responses based on user emotions and intent
- **Emotion Understanding**: AI analyzes user messages to detect feelings and respond appropriately
- **Typing Animation**: AllyMate shows "typing" indicator during API calls for realistic chat feel
- **Auto-scroll**: Messages automatically scroll to the latest
- **Responsive Design**: Works on mobile and desktop devices
- **Error Handling**: Graceful fallback messages when API calls fail

## AI Capabilities
AllyMate uses GPT-5 with a specialized system prompt to:
- Understand user emotions and intent from their messages
- Respond with genuine empathy and warmth
- Validate feelings without being preachy
- Match emotional tone appropriately
- Provide conversational, supportive responses (2-3 sentences)
- Use personalization when user provides their name

## Design Theme
- **Color Palette**: Soft pastels (light blue #b3e5fc, lavender #ce93d8, mint #e8f5e9)
- **Typography**: Segoe UI with friendly, rounded styling
- **Layout**: Centered container with gradient background
- **Accessibility**: High contrast text, large touch targets, clear visual hierarchy

## Technical Details
- **Frontend**: Vanilla HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js with Express server
- **AI Integration**: OpenAI GPT-5 via official SDK
- **Server**: Express on port 5000
- **Security**: API key stored securely in environment variables
- **API Endpoint**: POST /api/chat (accepts message and userName)

## Current Workflow
- **AllyMate Server**: `node server.js` (Express server with OpenAI integration)

## Environment Variables
- **OPENAI_API_KEY**: Required for AI-powered conversations
- **SESSION_SECRET**: Available for future session management

## Future Enhancements (Not Implemented)
- Conversation history persistence (localStorage or database)
- Multi-turn conversation context for deeper understanding
- Voice input/output capabilities
- Mini-games or interactive activities
- Customizable themes
- Daily check-in prompts and mood tracking over time
- Analytics for conversation insights

## User Preferences
- Natural, intelligent AI responses based on user message intent
- No pre-defined mood buttons (removed per user request)
- Focus on conversational, emotion-aware interactions

## Recent Changes
- **2025-10-20 (Initial)**: Created basic chat app with pre-defined responses
  - HTML structure with welcome screen and chat interface
  - Pastel gradient design system
  - Mood buttons for quick emotional support
  - Basic keyword detection

- **2025-10-20 (AI Upgrade)**: Integrated OpenAI for intelligent conversations
  - Added Node.js backend with Express
  - Integrated OpenAI GPT-5 for natural language understanding
  - Created empathetic system prompt for emotion-aware responses
  - Removed mood buttons for natural conversation flow
  - Implemented async API calls with proper error handling
  - Added input disabling and typing indicators during API calls
  - Secured API key via environment variables
