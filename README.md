# Business Growth With Reza — Website

Static website for **Md Reza Uzzaman** (Digital Marketing Trainer, WordPress & SEO Expert, Biral, Dinajpur).
Premium navy/gold design, fully responsive, no build step needed. Modern animated glass navigation, hero entrance, scroll-reveal, animated counters (prefers-reduced-motion respected).

## Pages

| File | Page |
|---|---|
| `index.html` | Home — hero, stats (480+ students, 80+ websites, 70+ campaigns), services, process, CTA |
| `services.html` | Services — WordPress, Local SEO, Meta Ads, Google Ads, SEO & AI Search, AI-Driven Marketing, FAQ |
| `about.html` | About Reza — story, skills, selected live work |
| `case-studies.html` | Case Studies — live client work, website/SEO audit work, labelled demos |
| `calculator.html` | Ads Budget Calculator — budget, 15% VAT toggle, estimated reach/messages ranges, creative suggestion, Messenger/WhatsApp handoff (Bengali) |
| `contact.html` | Contact — Facebook/Messenger links + form that opens Messenger |
| `admin/index.html` | Admin dashboard (demo — see warning below) |

## Folder structure

```
businessgrowthwithreza-site/
├── index.html
├── services.html
├── about.html
├── calculator.html
├── contact.html
├── css/
│   └── style.css        (all website styles — no inline CSS)
├── js/
│   ├── main.js          (all website scripts — no inline JS)
│   └── calculator.js    (Ads Budget Calculator logic; set REZA_WHATSAPP at top to enable WhatsApp button)
├── images/
│   ├── logo.jpg
│   ├── logo-mark.jpg
│   └── reza.jpg
└── admin/
    ├── index.html       (admin dashboard)
    ├── css/
    │   └── admin.css
    └── js/
        ├── data.js      (sample seed data)
        └── admin.js     (dashboard logic)
```

## ⚠️ Admin dashboard — read this first

The `/admin/` dashboard is a **front-end demo only**:

- **No real login.** Anyone who has the `/admin/` link can open it. There is no password protection.
- **No database.** All data (services, leads/messages, blog posts, settings) is **sample data saved in the visitor's own browser** using `localStorage`. It is not shared between devices or browsers, and clearing browser data deletes it.
- **Changes in the admin do not update the live website.** Editing a service or setting in the dashboard does not change `index.html`, `services.html`, etc. To change the live site, edit the HTML files (or ask Muse).
- **Do not store real client data, passwords, OTPs or private information** in the dashboard — it is not secure storage.
- The contact form does not save messages anywhere; it opens Messenger so the visitor can paste and send the message. Sample leads in the dashboard are examples only, not real enquiries.
- Data tools in Settings can export/import a JSON backup of the demo data, or reset it to the sample data.

For a real admin with login and a database, the site would need a backend (for example WordPress, or a hosted database with authentication) — that is a separate project.

## How to publish (Vercel / Netlify / GitHub Pages)

1. Upload **all files and folders** in this directory, keeping the structure exactly as above, with `index.html` at the root.
2. Do not upload only the HTML files — the `css/`, `js/`, `images/` and `admin/` folders must go up too, otherwise the site will appear unstyled.
3. On Vercel: import the GitHub repo or drag-and-drop the folder; no build command or framework preset is needed (static site).
4. After deploying, open the site and check the home page is styled (navy/gold), then check `/admin/` loads.

## SEO

- Canonical base: `https://businessgrowthwithreza.vercel.app` (update canonical/OG/schema/sitemap if the domain changes).
- `sitemap.xml` + `robots.txt` at root; `/admin/` is disallowed and noindex, and is not linked from the public footer.
- JSON-LD on every page (ProfessionalService, Person, WebSite, WebPage; FAQPage on Services + Calculator). No ratings/reviews schema — no fake proof.

## Editing

- Text: edit the `.html` files directly.
- Colours/fonts/layout: edit `css/style.css` (website) or `admin/css/admin.css` (dashboard).
- Behaviour: edit `js/main.js` or `admin/js/admin.js`.
- Sample admin data: edit `admin/js/data.js`, then use Settings → “Reset to Sample Data” in the dashboard to load the new samples.
- Facebook Page: https://www.facebook.com/businessgrowthwithreza
