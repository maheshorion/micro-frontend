# VueRemote — migrated to @softarc/native-federation (Vite)

This project was converted from Webpack Module Federation to **@softarc/native-federation** using **Vite**.

## Commands

```bash
# install deps
npm i

# run dev server at http://localhost:3003
npm run dev

# build for production (outputs to dist/ + remoteEntry.js)
npm run build

# preview the production build (also on :3003)
npm run preview
```

## Remotes / Exposes

- `./App` -> `src/App.vue`
- `./VueRemoteWebComponent` -> `src/components/VueRemoteWebComponent.vue`
- `./VueRemoteAppComponent` -> `src/components/VueRemoteAppComponent.vue`

**Remote entry:** `http://localhost:3003/assets/remoteEntry.js` (Vite build emits into `assets/`).
Your host should load this remote entry and then import the exposed modules above.

## Notes

- Webpack configuration and related loaders/plugins were removed.
- `index.html` and `src/main.js` are updated for Vite.
- If your host previously imported `vueRemoteApp/remoteEntry.js`, update it to consume the new Vite remote entry.
