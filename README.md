# Zora Rue - AI Voice & Chat Tarot Companion

A premium, voice-first AI tarot companion built for quiet, personal guidance. Users speak with Zora through real-time voice and chat, receive daily tarot cards, and build an ongoing relationship based on memory and trust.

## Design Philosophy

- **Emotional calm** - The app feels like entering a quiet candle-lit room
- **Deep trust** - Safe space for personal reflection
- **Habit formation** - Daily ritual behavior
- **Premium feel** - Mystical but modern, cinematic, dark mode first

## Tech Stack

- **React Native** with Expo
- **TypeScript** for type safety
- **React Navigation** for navigation
- **Zustand** for state management
- **Reanimated** for smooth animations
- **Expo AV** for voice features

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (Button, Card, Text, etc.)
│   └── chat/           # Chat-specific components
├── screens/            # App screens organized by feature
│   ├── onboarding/     # Welcome, Login, Signup, Intent, Education
│   ├── home/           # DailyCard, Reading, Chat, Voice
│   ├── discover/       # ReaderList, ReaderProfile
│   ├── monetization/   # Paywall, PowerUp
│   ├── utility/        # History, Settings
│   └── modals/         # CardDetail
├── navigation/         # Navigation configuration
├── store/              # Zustand state management
└── theme/              # Design system (colors, typography, spacing)
```

## Design System

### Colors
- **Primary**: Deep blacks (#0D0D0F)
- **Accent**: Muted gold (#D4B978), Warm amber (#E5A91A)
- **Mystical**: Deep purple (#6B5B8C)

### Typography
- **Display**: Serif fonts for headings
- **Body**: System sans-serif for readability
- **Mystical**: Italic serif for readings

### Components
- TarotCard with 3D flip animation
- VoiceWaveform visualization
- ChatBubble with typing indicators
- Premium Paywall
- Suggestion Chips

## Key Features

1. **Daily Card Ritual** - Draw and reveal your daily tarot card
2. **Voice Conversations** - Speak with Zora using voice
3. **Text Chat** - Traditional chat interface
4. **Multiple Readers** - Different AI personalities
5. **Reading History** - Track all past readings
6. **Premium Subscription** - Unlock full features

## Screens

### Onboarding
- Welcome with animated logo
- Login/Signup with social auth
- Intent Selection
- Educational slides

### Core Experience
- Daily Card with reveal animation
- Three-card spread readings
- Real-time chat with typing indicators
- Voice conversation with waveform

### Monetization
- Contextual paywall after engagement
- Power-up purchases
- Premium reader access

## License

Private - All rights reserved
