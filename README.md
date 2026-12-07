# CYBERBUNNY website (React + Vite)

## Run locally
```bash
npm install
npm run dev
```

## Build for production
```bash
npm run build     # output in /dist
npm run preview
```

## Edit project info
Everything editable is in `src/config.js`: launch date and timezone, contract address,
X and Telegram links, tokenomics, lore and roadmap.
The CA section shows "COMING SOON" until `contractAddress` is filled in.

## Deploy
Push to GitHub and import into Vercel or Netlify (framework: Vite, build `npm run build`, output `dist`).
After deploying, set the `og:image` in `index.html` to the full URL of `/assets/mascot.jpg`.
