# Contributing

Bug reports, corrections to festival dates and small fixes are all welcome.

## Before you start

For anything larger than a fix, open an issue first so nobody builds something twice. The [licence](LICENSE) is not open source: it allows learning and personal use. By sending a change you agree that it can be included under the same licence.

## Setting up

1. Fork the repository and create a branch, for example `fix/patro-leap-day`.
2. Run `npm install`, then `npm run dev`. Node 22.18 or newer is needed.
3. This project uses Next.js 16. Its guides are in `node_modules/next/dist/docs`, and they are more reliable than memory.

## Before you open a pull request

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm start
npm run check:site
```

The last one needs the site running in another terminal.

## House rules

- **It has to belong in a shop.** If a control could sit in any other website, find the thing on a shop counter that does the same job.
- **Nothing from the browser's own drawer.** No default selects, alerts, scrollbars or menus. Use `Sheet`, `Pick`, `ask` and `chit`.
- **Every animation goes through `lib/motion.ts` or CSS,** and stops when movement is switched off.
- **Say only what is true.** No invented ratings, numbers, urgency or guarantees.
- **Write like a person.** Short words, no long dashes, no hype.
- **No new runtime dependency** without a very good reason.
- Touch targets are at least 44 pixels, and everything works by keyboard.

## Questions

Write to [arunneupane0000@gmail.com](mailto:arunneupane0000@gmail.com), or find me at [arundada9000.vercel.app](https://arundada9000.vercel.app).
