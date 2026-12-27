# SIMS College of Physiotherapy

Website for SIMS College of Physiotherapy, Guntur. Built with Next.js, React and plain CSS. It is a separate project: nothing here changes the college's existing sites.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. For production: `npm run build`, then `npm start`. Vercel needs no special settings.

## Where things are

| To change | Edit |
| --- | --- |
| Phone, email, address, menu, leaders | `src/data/site.ts` |
| BPT, MPT, common questions | `src/data/programs.ts` |
| Labs and facilities | `src/data/facilities.ts` |
| Workshops, partnerships, results, careers | `src/data/pages.ts` |
| Events | `src/data/events.json` and `public/events` |
| Photo captions | `src/data/photo-catalog.json` |
| Colours and spacing | top of `src/styles/base.css` |

## Photos

Site photos were copied from the college's own photo folder. The originals are not stored here. To add one, list it in `photo-catalog.json` and run `npm run photos -- /path/to/originals`.

## Enquiry forms

Forms check every field. To deliver them by email, set the values from `.env.example` in Vercel (Settings, Environment Variables). Until then the visitor is told plainly that nothing was sent, and is offered a ready-written email instead.

## Checks

```bash
npm run typecheck
npm run test:site -- http://localhost:3000
```
