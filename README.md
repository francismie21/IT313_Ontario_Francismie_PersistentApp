# IT313_Ontario_Francismie_PersistentApp

Campus Connect is a React Native app demonstrating local data persistence.

## Storage choices
- **SecureStore:** session token only. It is a secret and should not be placed in AsyncStorage or Zustand.
- **AsyncStorage:** student display name and Zustand's persisted saved-events/theme state. These are small, non-secret key-value data.
- **Zustand persist:** stores only `savedEvents` and `darkMode`, using JSON storage, `partialize`, and version `1`.
- **SQLite:** structured personal notes (`id`, `title`, `createdAt`) because notes need insert, list, and delete operations.

## Important implementation details
- The Splash view remains visible until the SecureStore token check and Zustand hydration finish.
- `loadJson` uses `try/catch` and a fallback.
- SQLite statements use `?` placeholders for user-provided values.
- Sign-in is simulated: any non-empty name creates a fake token.
- Reset App Data clears saved events, theme, notes, name, and token.

## Run the app
1. Install Node.js LTS and VS Code.
2. Extract this project ZIP.
3. Open the extracted `IT313_Ontario_Francismie_PersistentApp` folder in VS Code.
4. Open Terminal in VS Code and run:
   ```bash
   npm install
   npx expo install --fix
   npx expo start -c
   ```
5. Open Expo Go on your phone and scan the QR code. Use an Android emulator if available.

## Test checklist
1. Sign in using a made-up name.
2. Save two events.
3. Change the theme switch.
4. Add two notes.
5. Fully close Expo Go / the app and reopen it.
6. Confirm the session, saved events, theme, and notes remain.
7. Log out and reopen: Login should appear.
8. Sign in again and use Reset App Data; confirm data is cleared.

## GitHub
Create a public repository named `IT313_Ontario_Francismie_PersistentApp`, then:
```bash
git init
git add .
git commit -m "Complete Laboratory 13 Persistent App"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/IT313_Ontario_Francismie_PersistentApp.git
git push -u origin main
```

Use a made-up sign-in name during recording. Never display or commit real passwords, API keys, or tokens.
