/* Sample seed data for the demo admin dashboard.
   Stored in the browser with localStorage only — no database, no real login. */
window.BGWR_SEED = {
  services: [
    { id: "s1", name: "WordPress Websites", category: "Website", price: "Quote after free demo", status: "Active", desc: "Business, landing page and WooCommerce websites." },
    { id: "s2", name: "Local SEO", category: "SEO", price: "Monthly package", status: "Active", desc: "Google Business Profile, Maps visibility and local keywords." },
    { id: "s3", name: "Meta Ads", category: "Advertising", price: "Setup + monthly management", status: "Active", desc: "Facebook and Instagram lead and sales campaigns with Pixel + CAPI tracking." },
    { id: "s4", name: "Google Ads", category: "Advertising", price: "Setup + monthly management", status: "Active", desc: "Search campaigns with GA4 conversion tracking." },
    { id: "s5", name: "SEO & AI Search (GEO/AEO)", category: "SEO", price: "Audit + optimisation", status: "Active", desc: "Organic visibility on Google and AI search." },
    { id: "s6", name: "AI-Driven Marketing Training", category: "Training", price: "Batch / one-to-one", status: "Paused", desc: "Practical AI tools for marketing teams and students." }
  ],
  leads: [
    { id: "l1", name: "Sample: Agro Feed Owner", business: "Sample Agro & Feed, Dinajpur", service: "WordPress Website", status: "New", date: "2026-12-26", message: "Demo dekhan, page-er jonno website lagbe." },
    { id: "l2", name: "Sample: Dental Clinic", business: "Sample Dental, Rangpur", service: "Local SEO", status: "Contacted", date: "2026-12-25", message: "Google-e clinic khuje pawa jay na, help lagbe." },
    { id: "l3", name: "Sample: Fashion Shop", business: "Sample Fashion, Dhaka", service: "Meta Ads", status: "Demo Sent", date: "2026-12-24", message: "Facebook ads theke order barate chai." },
    { id: "l4", name: "Sample: Coaching Center", business: "Sample Academy, Biral", service: "Google Ads", status: "Client", date: "2026-12-20", message: "Admission-er jonno lead lagbe." }
  ],
  cases: [
    { id: "c1", name: "SA Agro Feed", type: "Live Work", note: "Agro-feed company website, live.", link: "https://saagrofeeds.com/" },
    { id: "c2", name: "Krishibid Feed", type: "Live Work", note: "Feed company website.", link: "https://krishibidfeed.com/" },
    { id: "c3", name: "AGOGA Gym Bondi", type: "Audit Work", note: "Website + SEO audit, optimisation priorities.", link: "http://www.agoga.com.au/" },
    { id: "c4", name: "Baliadangi Pure Food Store", type: "Demo", note: "Class demo e-commerce site.", link: "" }
  ],
  enquiries: [
    { id: "e1", business: "Sample: Fashion Shop, Dhaka", objective: "Messages", budget: "15000", status: "New", date: "2026-12-26" },
    { id: "e2", business: "Sample: Restaurant, Dinajpur", objective: "Sales / Orders", budget: "30000", status: "Contacted", date: "2026-12-25" }
  ],
  posts: [
    { id: "p1", title: "Business Growth Tips With AI — Day 1", excerpt: "One practical AI tip a day for local business owners.", status: "Published", date: "2026-12-25" },
    { id: "p2", title: "Website Thaklei Customer Asbe Na — Keno?", excerpt: "Why a website alone does not bring customers, and what actually works.", status: "Published", date: "2026-12-23" },
    { id: "p3", title: "Local SEO: Google Maps-e Customer Pawar Upay", excerpt: "Simple steps to show up when nearby customers search.", status: "Draft", date: "2026-12-27" }
  ],
  settings: {
    name: "Business Growth With Reza",
    tagline: "Paid + Organic Growth That Sells",
    facebook: "https://www.facebook.com/businessgrowthwithreza",
    location: "Biral, Dinajpur, Bangladesh",
    offer: "Free homepage demo or mini-audit",
    title: "Business Growth With Reza — WordPress, Local SEO, Meta & Google Ads",
    whatsapp: "+8801821736998"
  }
};
