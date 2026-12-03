# Trinket Frontend

The mobile and web app for Trinket, a gamified productivity app with a pirate theme. Built with React Native, Expo and Expo Router. See the [root README](../README.md) for the project overview and team.

## Run it

```bash
cd frontend
npm install
npx expo start
```

Then press `w` for the web version, `i` for the iOS simulator, or `a` for Android. You can also scan the QR code with Expo Go on a phone.

Other commands:

| Command | What it does |
| --- | --- |
| `npm run web` | Start straight into the web version |
| `npm run ios` | Start straight into the iOS simulator |
| `npm run android` | Start straight into the Android emulator |
| `npm run lint` | Check the code with ESLint (Expo config) |

## What is built so far

| Screen | File | Status |
| --- | --- | --- |
| Login | `src/app/index.tsx` | Username and password boxes and a Log in button. No real sign-in yet: the button goes straight to the Chat tab. |
| Chat | `src/app/maintabs/chat.tsx` | Chat bubbles with the parrot. The parrot answers with placeholder text until the chatbot is connected. |
| Home | `src/app/maintabs/home.tsx` | Placeholder |
| Shop | `src/app/maintabs/shop.tsx` | Placeholder |
| Profile | `src/app/maintabs/profile.tsx` | Placeholder |

The bottom tab bar (Home, Chat, Shop, Profile) and the trinket counter in the top right live in `src/app/maintabs/_layout.tsx`. The counter shows a fixed number for now.

## How the layout works

Every screen is designed at a fixed 500 x 900 size and wrapped in `PhoneFrame` (`src/components/phone-frame.tsx`). The frame shrinks the whole screen to fit smaller windows and never grows past the designed size, so a position like `top: 480` always lands on the same spot.

When you add a new screen, wrap it in `PhoneFrame` unless it sits inside `maintabs`, which already has one.

## Folder guide

```
frontend/
  src/
    app/              screens (the file path is the route)
      index.tsx       login
      maintabs/       the four tabs and their shared tab bar
    components/       shared pieces such as PhoneFrame
    constants/        theme values, including the fonts
    hooks/            color scheme and theme hooks
    global.css        font variables for web
  assets/images/      backgrounds, textures, tab icons, the trinket coin
```

## Style notes

- Headings and buttons use the Pirata One font, loaded in `src/app/_layout.tsx`.
- Use the font names from `src/constants/theme.ts` instead of typing the font name in each file.
- Images use `expo-image` (`Image` and `ImageBackground`).

## Next steps

- Connect the Chat tab to the chatbot backend
- Real sign-in on the login screen
- Build out the Home, Shop and Profile tabs
- Make the trinket counter show the real balance
