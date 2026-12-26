# Google Play Store — Readiness Pack
## Business Growth With Reza (PWA → TWA)

## এখন যা ready
- PWA: manifest.webmanifest, icons 192/512/maskable, service worker, offline page, install prompt
- Phone-এ Chrome দিয়ে site খুললে "Install app / অ্যাপ ইনস্টল করুন" করা যাবে (Play Store ছাড়াই)
- Privacy policy live: https://businessgrowthwithreza.vercel.app/privacy.html

## Play Store-এ দিতে যা লাগবে (Reza-r step)
1. Google Play Developer account — one-time **$25** fee (কার্ড লাগবে), identity verification (NID/passport — Reza-r passport nai, NID diye hobe kina account kholar somoy dekhte hobe)
2. PWABuilder (pwabuilder.com) ba Bubblewrap diye Android App Bundle (.aab) banano — site URL dilei package toiri hobe; signing key যত্নে রাখতে হবে, হারালে update দেওয়া যাবে না
3. Digital Asset Links: package bananor por SHA-256 fingerprint দিয়ে `.well-known/assetlinks.json` live site-এ বসাতে হবে (template: assetlinks.template.json) — এটা ছাড়া app-এ browser bar দেখাবে
4. Store listing: title/description (listing-draft.md ready), icon 512, feature graphic 1024×500, phone screenshots কমপক্ষে 2টা (1080×1920 recommended), category Business
5. Data safety form (answers draft ready), content rating questionnaire, target audience
6. Submit → Google review সাধারণত কয়েক দিন

## খরচ
- Developer account $25 one-time ছাড়া আর খরচ নেই। PWABuilder/Bubblewrap free।
- Muse টাকা খরচ বা account খুলতে পারবে না — $25 payment Reza-kei korte hobe।

## Screenshot checklist
- [ ] Home (hero + services)
- [ ] Budget Calculator (hisab shoho)
- [ ] Case Studies
- [ ] Contact/WhatsApp CTA
- Size: phone 1080×1920 (min 320px, max 3840px), feature graphic 1024×500, icon 512×512 (ready: icons/icon-512.png)
