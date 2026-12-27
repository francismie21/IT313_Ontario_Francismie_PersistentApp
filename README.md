# IT313_Ontario_Francismie_PersistentApp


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

run the app
   npm install
   npx expo install --fix
   npx expo start -c
   ```
5. Open Expo Go on your phone and scan the QR code. Use an Android emulator if available.
