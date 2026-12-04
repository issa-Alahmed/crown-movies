# 👑 Crown Movies

A Premium Cinematic Mobile Application built with React Native and Expo. Crown Movies delivers a luxurious, dark-themed movie discovery experience, integrating seamlessly with The Movie Database (TMDB) API.

## 📱 Features

- **Cinematic UI/UX**: Dark mode by default with Royal Gold accents (`#D4AF37`) and Glassmorphism elements.
- **Dynamic Home Screen**: Horizontal carousels for Trending, Top Rated, and 5 different Genres (Action, Comedy, Horror, Romance, Sci-Fi).
- **Smart Search**: Real-time movie search with `lodash.debounce` to optimize API requests.
- **Movie Details**: In-depth movie info, cast members, similar movies, and direct YouTube trailer playback via WebView.
- **Actor Profiles**: Dedicated screens for actor biographies and their known works.
- **Crown Vault (Offline Favorites)**: Save movies locally using `AsyncStorage` to view later, even without an internet connection.
- **Crown's Picks**: Mood-based movie recommendations.
- **Swipe to Match**: Tinder-like swipeable interface to quickly save or discard movies.
- **Skeleton Loading**: Smooth shimmer effects while data is loading.
- **Performance**: Powered by `@tanstack/react-query` for aggressive caching and state management.

## 🛠️ Tech Stack

- **Framework**: React Native (Expo SDK 58)
- **Language**: TypeScript
- **Styling**: NativeWind (Tailwind CSS)
- **Navigation**: React Navigation (Native Stack & Bottom Tabs)
- **State Management / Fetching**: React Query, Axios, React Context
- **Animations & Gestures**: React Native Reanimated, Gesture Handler
- **Local Storage**: AsyncStorage

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or v20+)
- Expo CLI
- Android Studio / Emulator or physical device

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/crown-movies.git
   cd crown-movies

2. Install dependencies:
    npm install

3. Environment Variables:
Create a .env file in the root directory and add your TMDB Read Access Token:
    EXPO_PUBLIC_TMDB_TOKEN=your_tmdb_token_here

4. Start the development server:
    npx expo start -c

⚠️ Legal Notice
This product uses the TMDB API but is not endorsed or certified by TMDB. This application is built for educational and portfolio purposes only.

👨‍💻 Author
Mohamed Issa (Crown Castle)

Full-Stack Developer & Security Enthusiast

