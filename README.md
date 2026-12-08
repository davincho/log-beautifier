# 🦄 Log Beautifier

Trying to make sense of console output that contains ANSI color token? We got you covered:

- 🔓 Your data is safe - parsing happens 100% in your browser (no logs are being send over the wire)
- 🐛 Shortcut to jump to the next bug
- 🔎 Full text search

Try it out now: https://log-beautifier.vercel.app/

![log-beautifier](https://user-images.githubusercontent.com/2635143/201309985-ffe520dd-7e16-4f71-979e-2034af24afb9.gif)

## Development

1. Install dependencies `pnpm install`
2. Run `pnpm dev` to start the local development server

Use Node.js 22.13 or newer and pnpm 10.30.3. TypeScript stays on 6.0 until
Next.js's ESLint configuration supports TypeScript 7.

## Verification

```sh
pnpm lint
pnpm typecheck
pnpm exec vitest run
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

Browser tests run against the production build on desktop and mobile Chromium,
covering ANSI rendering, search, error navigation, and shared log URLs.
