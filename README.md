# MithilanchalKart — Deployable Demo (No Firebase/Razorpay)
Flipkart-style e-commerce demo you can run locally or deploy to Vercel **without any keys**.

## Quickstart
```bash
npm install
npx tailwindcss init -p  # if needed locally; Vercel uses config in repo
npm run dev
# open http://localhost:3000
```
Login:
- User: `user@test.com` / `123456`
- Admin: `admin@test.com` / `123456`

## Deploy to Vercel
- Push this repo to GitHub
- On https://vercel.com → New Project → import the repo → Deploy

## Notes
- Data is stored in-memory (resets on redeploy).
- Admin at `/admin` can add/edit products and manage orders.
