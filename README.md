# 💪 PT-Boek - Booking voor Personal Trainers

Online boekingssysteem speciaal voor Personal Trainers.

## Features

- **Online boeken** - Klanten boeken zelf via je persoonlijke link
- **Pakketten** - 10-rittenkaarten en abonnementen bijhouden
- **Herinneringen** - Automatisch 24u van tevoren
- **Annuleringsbeleid** - 24u grens automatisch afgedwongen
- **Weekoverzicht** - Zie al je sessies in één oogopslag

## Demo

- Homepage: `/`
- Boekingsflow (klant): `/book/demo`
- Trainer dashboard: `/trainer`

## Tech Stack

- Next.js 14 + TypeScript
- Tailwind CSS
- Prisma + SQLite

## Installatie

```bash
git clone https://github.com/1Company/jms-pt-scheduler.git
cd jms-pt-scheduler
npm install
npx prisma db push
npm run dev
```

## Deployment

1. Push naar GitHub
2. Connect met Vercel
3. Voeg `DATABASE_URL` toe
4. Deploy!

## Licentie

MIT - Gemaakt door JMS 🎩
