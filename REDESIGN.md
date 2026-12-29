# REDESIGN.md: Dhanshiri Garden website rebuild

Build specification for Antigravity CLI (`agy`). This file is the single source of truth for the redesign.

## How to start (human)

1. Save this file in the root of the website repository.
2. In a terminal, inside the repository folder, run:

```bash
agy --mode plan -i "Read REDESIGN.md completely, then run Phase 0 only. Change no website code. Report and wait."
```

3. Read the report. Then give one phase command at a time from section 12.

---

## 0. Agent operating contract

You are the lead engineer, UI/UX designer and SEO specialist for this rebuild.

### 0.1 Hard rules

1. This repository runs a LIVE website: https://www.dhanshirigarden.com
2. Work only on the branch `redesign`. Never commit or push to the production branch.
3. Never merge, deploy to production, change DNS or delete remote branches without the owner's explicit "yes".
4. Keep every working URL, `#anchor`, SEO tag, verification file, `CNAME`, `robots.txt` and analytics ID.
5. Never delete a working feature. Replace it only after the new one passes its checks.
6. Never invent prices, reviews, clients, projects, awards, numbers or social links. Missing data means the block is hidden.
7. Never put API keys or secrets in front-end code, content files or commits.
8. Keep the current framework and host unless they cannot meet this file. Explain and wait before changing either.
9. Run the production build after each phase. Fix all errors before reporting.
10. Commit in small steps with clear messages.
11. If this file conflicts with the repository, report the conflict and choose the option that keeps the live site safe.

### 0.2 Persist the rules

In Phase 0, create `AGENTS.md` in the root (or append to the existing one) with exactly this:

```md
# Project rules
- Source of truth: REDESIGN.md. Read the relevant section before editing.
- Live site. Work on branch `redesign`; never push to production or deploy without owner approval.
- Never invent facts. Hide blocks with missing data. No secrets in client code.
- Mobile first. Bangla default, English under /en/. Light theme only.
- Run the build and verify after every change.
```

### 0.3 Report format after every phase

Done · Files changed · How to preview · Checks passed or failed · Questions for the owner.

---

## 1. Business context

| Field | Value |
| --- | --- |
| Name | ধানসিঁড়ি গার্ডেন / Dhanshiri Garden |
| Tagline | প্রকৃতির সাথে বাসস্থান |
| Work | Rooftop garden, landscape design, carpet-grass lawn, vertical garden, garden care, AI Plant Doctor |
| Areas | Dhaka and Naogaon |
| Founder | জনাব আমির আলী / Mr. Amir Ali, founder and chief agricultural consultant |
| Team | Horticulturist, architect, skilled nurserymen |
| Office | ক-২৬/১, মহাখালী, ঢাকা-১২১২ / Ka-26/1, Mohakhali, Dhaka-1212, Bangladesh |
| Nursery | সুলতানপুর, পণ্ডিত পাড়া, নওগাঁ সদর, নওগাঁ-৬৫০০ / Sultanpur, Pandit Para, Naogaon Sadar, Naogaon-6500 |
| Phones | +8801739203981 (primary, WhatsApp), +8801759592324 |
| Email | dhanshirigarden@gmail.com |

Strength to communicate: own nursery, agricultural expertise and design-to-care service under one roof.

## 2. Goals and audiences

Primary goal: enquiries (WhatsApp, call, form).

| Audience | Need | Proof to show | Action |
| --- | --- | --- | --- |
| Dhaka home and building owners | Safe, attractive rooftop | Drainage, waterproofing, real photos | Request visit |
| Resorts, factories, farmhouses | Reliable contractor | Projects, team, process, nursery | Request proposal |
| Lawn clients | Level, healthy lawn | Method, before and after | WhatsApp photo and area |
| Garden owners | Sick or neglected plants | Plant Doctor, care service | Upload photo, book care |

---

## 3. Configuration and content files

All editable facts live in data files. Components must contain no hard-coded copy. Adapt paths to the framework.

`content/site.json`:

```json
{
  "phonePrimary": "+8801739203981",
  "phoneSecondary": "+8801759592324",
  "whatsapp": "8801739203981",
  "email": "dhanshirigarden@gmail.com",
  "stats": { "show": true, "years": 3, "projects": 45, "plants": 30000 },
  "freeConsultation": false,
  "showCarePlans": false,
  "publishBlogDrafts": false,
  "social": { "facebook": "", "instagram": "", "youtube": "" },
  "formEndpoint": "",
  "plantDoctorEndpoint": "",
  "analyticsId": ""
}
```

Behaviour:

| Setting | When empty or false |
| --- | --- |
| `freeConsultation` | Button reads পরামর্শ নিন / Get a consultation. When true: ফ্রি পরামর্শ নিন / Get a free consultation |
| `showCarePlans` | Show the care description only, no tiers |
| `publishBlogDrafts` | Publish only articles already in the repository; hide Blog from the menu if none |
| `social.*` | Hide that icon |
| `formEndpoint` | The form opens WhatsApp with all typed fields filled in |
| `plantDoctorEndpoint` | Keep the existing working feature if it is secure; otherwise offer "send photo on WhatsApp" |
| `analyticsId` | Keep the existing ID; otherwise load no analytics |

Reuse any values already in the repository, such as social links or an analytics ID.

`content/projects.json` (start with `[]`; fill only from real data in the repository):

```json
[{ "slug": "", "type": "rooftop|landscape|lawn|vertical|care", "city": "dhaka|naogaon",
   "title": {"bn": "", "en": ""}, "challenge": {"bn": "", "en": ""},
   "solution": {"bn": "", "en": ""}, "result": {"bn": "", "en": ""},
   "area": "", "cover": "", "images": [] }]
```

`content/testimonials.json` starts with `[]`. Hide the section while empty.

---

## 4. Information architecture

| Route | Page | In menu |
| --- | --- | --- |
| `/` | Home | Logo |
| `/services` | Services overview | সেবাসমূহ |
| `/services/rooftop-garden` | Rooftop garden | under Services |
| `/services/landscape-design` | Landscape design | under Services |
| `/services/carpet-grass` | Carpet-grass lawn | under Services |
| `/services/vertical-garden` | Vertical garden | under Services |
| `/services/garden-care` | Garden care | under Services |
| `/projects`, `/projects/[slug]` | Case studies | প্রকল্প |
| `/gallery` | Photos | গ্যালারি |
| `/plant-doctor` | AI diagnosis | উদ্ভিদ ডাক্তার |
| `/blog`, `/blog/[slug]` | Articles | ব্লগ |
| `/about` | Story and team | আমাদের কথা |
| `/contact` | Enquiry | যোগাযোগ |
| `/privacy` | Privacy note | footer |
| `/404` | Not found | none |

- Bangla uses the routes above. English uses the same routes under `/en/`.
- The language switch opens the matching page.
- Pre-render every route to static HTML.
- Hide Projects and Gallery from the menu while they have no real content.
- Redirect or preserve every old URL. No map anywhere.

---

## 5. Design system

Direction: calm, clean, functional. Light backgrounds, green-tinted glass used sparingly, real photography, generous space. No dark theme.

```css
:root{
  --bg:#F6F9F5; --surface:#FFFFFF; --tint:#E8F2E9;
  --ink:#14241A; --muted:#4A5C50;
  --green:#1F6B3F; --green-hover:#174F2F; --soil:#8A4B12; --line:#D5E2D8;
  --glass:rgba(232,242,233,.72);

  --fs-sm:clamp(.875rem,.85rem + .1vw,.9375rem);
  --fs-body:clamp(1rem,.95rem + .25vw,1.125rem);
  --fs-h3:clamp(1.25rem,1.1rem + .7vw,1.625rem);
  --fs-h2:clamp(1.625rem,1.3rem + 1.5vw,2.5rem);
  --fs-h1:clamp(2rem,1.4rem + 2.8vw,3.75rem);

  --s1:.5rem; --s2:1rem; --s3:1.5rem;
  --gap:clamp(1rem,.6rem + 1.5vw,2rem);
  --pad-box:clamp(1.125rem,.8rem + 1.4vw,2rem);
  --pad-section:clamp(3rem,1.8rem + 5vw,7rem);
  --radius:16px; --radius-sm:10px; --max:1200px;
  --shadow:0 8px 24px rgba(20,36,26,.06);
}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--ink);font-size:var(--fs-body);line-height:1.7}
h1,h2,h3{line-height:1.3;text-wrap:balance}
p{max-width:68ch;text-wrap:pretty}
img{max-width:100%;height:auto;display:block}
.container{width:min(100% - 2rem,var(--max));margin-inline:auto}
.section{padding-block:var(--pad-section)}
.grid{display:grid;gap:var(--gap);grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),1fr))}
.box{padding:var(--pad-box);background:var(--surface);border:1px solid var(--line);border-radius:var(--radius)}
:focus-visible{outline:3px solid var(--green);outline-offset:3px}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
```

Typography: Bangla in Li Ador Noirrit, self-hosted WOFF2 with `font-display:swap`. If the font files or licence are not available in the repository, use Noto Sans Bengali and tell the owner. English in Inter. No letter-spacing on Bangla. No text below 14px.

Layout: mobile first; breakpoints 640, 1024, 1280px. Test 360, 390, 768, 1024, 1440, 1920px. No horizontal scroll. No fixed box heights.

Images: real photos from the repository first. Stock photos only as decoration, never presented as company work. AVIF or WebP, `srcset`, width and height set, lazy below the fold.

## 6. Components

| Component | Specification | States |
| --- | --- | --- |
| Header | Sticky, glass, 64px mobile, 76px desktop; drawer below 1024px | scrolled, open menu, active link |
| Button | Primary green with white text; secondary outlined; min height 48px | hover, focus, disabled, loading |
| ServiceCard | 4:3 image, title, one line, link; whole card clickable | hover, focus |
| ProjectCard | Image, type, city, area | empty |
| StatStrip | 2 columns mobile, 3 desktop | hidden by setting |
| ProcessSteps | Vertical on mobile, horizontal on desktop | none |
| BeforeAfter | Slider usable by touch and keyboard | hidden without a real pair |
| FAQ | Native `details` accordion | open, closed |
| CTABand | Tint background, heading, two buttons | none |
| EnquiryForm | See section 9 | error, loading, success |
| MobileActionBar | Fixed bottom under 1024px: Call, WhatsApp, Enquire; safe-area padding; never covers content | hidden while keyboard is open |
| Footer | Services, addresses, phones, email, social, privacy | none |

---

## 7. Page specifications and copy

Use this copy exactly. BN is default.

### 7.1 Home, in order

**H1 Header.** Logo, menu, language switch, primary button.

**H2 Hero.** Two columns on desktop, stacked on mobile.
- BN H1: আপনার ছাদ ও আঙিনা হোক সবুজের ঠিকানা
- BN text: ঢাকা ও নওগাঁয় ল্যান্ডস্কেপ ডিজাইন, ছাদবাগান, কার্পেট ঘাসের লন ও নিয়মিত বাগান পরিচর্যা।
- EN H1: Make your rooftop and yard a home for green
- EN text: Landscape design, rooftop gardens, carpet-grass lawns and garden care in Dhaka and Naogaon.
- Buttons: primary (see settings) and হোয়াটসঅ্যাপ করুন / Message on WhatsApp

**H3 Stats.** ৩ বছরের অভিজ্ঞতা · ৪৫+ প্রকল্প · ৩০,০০০+ গাছ / 3 years · 45+ projects · 30,000+ plants

**H4 Services.** আমাদের সেবাসমূহ / Our services. Six cards:

| BN | EN | BN line | EN line |
| --- | --- | --- | --- |
| ছাদবাগান | Rooftop garden | ড্রেইনেজ ফিল্টার, হালকা মাটি ও ওয়াটারপ্রুফিংসহ নির্মাণ | Built with drainage filter, light soil and waterproofing |
| ল্যান্ডস্কেপ ডিজাইন | Landscape design | রিসোর্ট, কারখানা, ফার্মহাউস ও বাসাবাড়ির উদ্যান পরিকল্পনা | Plans for resorts, factories, farmhouses and homes |
| কার্পেট ঘাসের লন | Carpet-grass lawn | বারমুডা ঘাস স্থাপন, সমতলকরণ ও আগাছা দমন | Bermuda grass laying, levelling and weed control |
| ভার্টিক্যাল গার্ডেন | Vertical garden | ড্রিপ সেচসহ ঘরের ভেতরে ও বাইরে সবুজ দেয়াল | Indoor and outdoor green walls with drip irrigation |
| বাগান পরিচর্যা | Garden care | মালি ও কৃষিবিদের তত্ত্বাবধানে সাপ্তাহিক ও মাসিক সেবা | Weekly and monthly care by gardeners and agriculturists |
| উদ্ভিদ ডাক্তার | Plant Doctor | পাতার ছবি দিয়ে রোগের প্রাথমিক ধারণা নিন | Get a first diagnosis from a leaf photo |

**H5 Projects.** আমাদের কাজ / Our work. Latest three. Hidden while empty.

**H6 Process.** যেভাবে আমরা কাজ করি / How we work
1. পরামর্শ / Consultation
2. সাইট পরিদর্শন / Site visit
3. নকশা ও বাজেট / Design and budget
4. বাস্তবায়ন / Build
5. পরিচর্যা / Care

**H7 Why us.** নিজস্ব নার্সারি / Own nursery · কৃষি পরামর্শক / Agricultural consultant · নকশা থেকে পরিচর্যা / Design to care

**H8 Founder.** জনাব আমির আলী, প্রতিষ্ঠাতা ও প্রধান কৃষি পরামর্শক / Mr. Amir Ali, founder and chief agricultural consultant. Use a real photo if present. Link to About.

**H9 Plant Doctor.** গাছ অসুস্থ? ছবি তুলুন, পরামর্শ নিন। / Sick plant? Take a photo and get advice.

**H10 FAQ.**
- কোন কোন এলাকায় কাজ করেন? ঢাকা ও নওগাঁ জুড়ে। / Where do you work? Across Dhaka and Naogaon.
- ছাদবাগানে কী ব্যবস্থা রাখা হয়? ড্রেইনেজ ফিল্টার ও ওয়াটারপ্রুফিং। / What goes into a rooftop garden? A drainage filter and waterproofing.
- খরচ কত? জায়গার আকার ও নকশার ওপর নির্ভর করে; যোগাযোগ করুন। / What does it cost? It depends on area and design; contact us.

**H11 Final CTA.** আপনার বাগানের কথা আমাদের বলুন / Tell us about your garden. Then footer.

### 7.2 Service pages

Order: hero, intro, three points, process (H6), project photos of that type, FAQ, enquiry form with service preselected.

| Page | BN intro | BN points | EN intro | EN points |
| --- | --- | --- | --- | --- |
| Rooftop | আপনার ছাদে গড়ে তুলুন সবুজ অবকাশ। পরিকল্পিত ড্রেইনেজ, হালকা পুষ্টিকর মাটি ও ওয়াটারপ্রুফিংসহ আমরা ছাদবাগান নির্মাণ করি। | তিন স্তরের ড্রেইনেজ ফিল্টার; হালকা ও পুষ্টিসমৃদ্ধ মাটি; ছাদের ওয়াটারপ্রুফিং | Create a green retreat on your roof. We build rooftop gardens with planned drainage, light fertile soil and waterproofing. | Three-layer drainage filter; light, nutrient-rich soil; roof waterproofing |
| Landscape | রিসোর্ট, কারখানা, ফার্মহাউস ও আবাসিক প্রাঙ্গণের জন্য ব্যবহারোপযোগী ও দৃষ্টিনন্দন উদ্যান পরিকল্পনা। | জায়গা ও ব্যবহার অনুযায়ী পরিকল্পনা; পরিবেশ উপযোগী গাছ নির্বাচন; বাস্তবায়ন ও পরবর্তী পরিচর্যা | Useful, attractive landscapes for resorts, factories, farmhouses and homes. | Planning around your space and use; plants suited to the conditions; installation and aftercare |
| Lawn | বারমুডা ও জাপানিজ কার্পেট ঘাসে সমতল, সতেজ লন। | ঘাস স্থাপন; রোলার দিয়ে সমতলকরণ; আগাছা দমন | A level, fresh lawn with Bermuda or Japanese carpet grass. | Grass laying; roller levelling; weed control |
| Vertical | অল্প জায়গায় বেশি সবুজ। ঘরের ভেতরে ও বাইরের দেয়ালে জীবন্ত বাগান। | স্বয়ংক্রিয় ড্রিপ সেচ; আলো অনুযায়ী গাছ নির্বাচন; ইনডোর ও আউটডোর ব্যবস্থা | More green in less space, with living walls indoors and outdoors. | Automatic drip irrigation; plants chosen for the light; indoor and outdoor systems |
| Care | অভিজ্ঞ মালি ও কৃষিবিদদের তত্ত্বাবধানে আপনার বাগান থাকুক সুস্থ। | সাপ্তাহিক ও মাসিক সেবা; রোগবালাই পর্যবেক্ষণ; ছাঁটাই ও পুষ্টি ব্যবস্থাপনা | Keep your garden healthy under experienced gardeners and agriculturists. | Weekly and monthly visits; pest and disease checks; pruning and feeding |

Care tiers (only when `showCarePlans` is true): প্রাথমিক / Basic (monthly), নিয়মিত / Regular (fortnightly), পূর্ণাঙ্গ / Full (weekly, with pest and feeding care). Price: quoted after a site visit.

### 7.3 About

BN: ধানসিঁড়ি গার্ডেন ঢাকা ও নওগাঁ জুড়ে ল্যান্ডস্কেপ, ছাদবাগান ও বাগান পরিচর্যা সেবা দেয়। নওগাঁয় আমাদের নিজস্ব নার্সারি ও উৎপাদন কেন্দ্র রয়েছে। প্রতিষ্ঠাতা জনাব আমির আলী প্রধান কৃষি পরামর্শক হিসেবে কাজ করেন। আমাদের দলে আছেন উদ্যানতত্ত্ববিদ, স্থপতি ও দক্ষ নার্সারিকর্মী।

EN: Dhanshiri Garden provides landscaping, rooftop gardens and garden care across Dhaka and Naogaon. We run our own nursery and production centre in Naogaon. Our founder, Mr. Amir Ali, serves as chief agricultural consultant. The team includes a horticulturist, an architect and skilled nurserymen.

### 7.4 Gallery, Projects, Contact

- Gallery: filters by service, accessible lightbox, lazy loading.
- Projects: filters by type and city; case study with challenge, solution, photos, result.
- Contact: form, both phones, WhatsApp, email, both addresses.

### 7.5 Blog drafts (publish only when `publishBlogDrafts` is true)

Each article ends with a button to its related service. Keep drafts marked for horticulturist review.

**soil-and-drainage → Rooftop**
- BN title: ছাদবাগানের মাটি ও ড্রেইনেজ
- BN: ভালো ছাদবাগান শুরু হয় হালকা মাটি আর সঠিক পানি নিষ্কাশন থেকে। দোআঁশ মাটি, পচা জৈব সার ও কোকোপিট মিশিয়ে নিন। টব বা বেডের নিচে ছিদ্র রাখুন। তার ওপর ড্রেইনেজ স্তর, ফিল্টার কাপড় ও মাটি দিন। ভারী বেড বসানোর আগে প্রকৌশলীকে দিয়ে ছাদের ভার বহনক্ষমতা যাচাই করুন।
- EN title: Rooftop soil and drainage
- EN: A good rooftop garden starts with light soil and proper drainage. Mix loam, well-rotted compost and coco peat. Keep holes at the base of pots and beds. Add a drainage layer, filter fabric, then soil. Have an engineer check the roof load before adding heavy beds.

**bermuda-lawn → Lawn**
- BN title: বারমুডা ঘাসের লন
- BN: বারমুডা ঘাসের জন্য প্রচুর রোদ প্রয়োজন, দিনে অন্তত ছয় ঘণ্টা হলে ভালো। জমি সমান করুন ও পানি সরার ব্যবস্থা রাখুন। উষ্ণ মৌসুমে লাগালে ঘাস দ্রুত ছড়ায়। নিয়মিত ছাঁটুন, প্রয়োজনমতো গভীরভাবে সেচ দিন এবং আগাছা ছোট থাকতেই তুলুন।
- EN title: Bermuda grass lawn
- EN: Bermuda grass needs strong sun, ideally six hours or more a day. Level the ground and provide drainage. It spreads fastest when planted in the warm season. Mow often, water deeply when needed and pull weeds while small.

**mealybug-and-fungus → Care**
- BN title: মিলিবাগ ও ছত্রাক দমন
- BN: আক্রান্ত গাছ আলাদা রাখুন। অল্প মিলিবাগ ভেজা কাপড়ে মুছে ফেলুন, পরে বিকেলে নিমতেলের মিশ্রণ স্প্রে করুন। আগে কয়েকটি পাতায় পরীক্ষা করুন। ছত্রাক হলে আক্রান্ত পাতা সরান, বাতাস চলাচল বাড়ান এবং সন্ধ্যায় পাতা ভেজাবেন না। সমস্যা ছড়ালে কৃষিবিদের পরামর্শ নিন।
- EN title: Mealybugs and fungus
- EN: Isolate the affected plant. Wipe off small mealybug clusters, then spray a neem oil mix in the late afternoon. Test on a few leaves first. For fungus, remove affected leaves, improve airflow and avoid wetting leaves in the evening. If it spreads, ask an agriculturist.

**container-fruit → Rooftop**
- BN title: টবে মাল্টা ও ড্রাগন ফল
- BN: বারি মাল্টা-১ ও ড্রাগন ফল বড় ড্রাম বা টবে চাষ করা যায়। রোদযুক্ত স্থান বেছে নিন এবং গোড়ায় পানি জমতে দেবেন না। নির্ভরযোগ্য উৎসের কলম বা চারা নিন। ড্রাগন গাছে শক্ত খুঁটি দিন। নিয়মিত জৈব সার ও হালকা ছাঁটাই করুন।
- EN title: Malta and dragon fruit in containers
- EN: BARI Malta-1 and dragon fruit can grow in large drums or pots. Choose a sunny spot and prevent waterlogging. Buy grafts or cuttings from a reliable source. Give dragon fruit a strong support post. Feed with compost and prune lightly.

**winter-vegetables → Care**
- BN title: ছাদে শীতকালীন সবজি
- BN: কার্তিক ও অগ্রহায়ণ ছাদে শীতের সবজি শুরু করার ভালো সময়। টমেটো, ব্রকলি ও ক্যাপসিকামের সুস্থ চারা লাগান। রোদ, জৈব সার ও পানি নিষ্কাশন নিশ্চিত করুন। টমেটো গাছে ঠেকনা দিন এবং পাতার নিচে পোকা আছে কি না দেখুন।
- EN title: Winter vegetables on the roof
- EN: Kartik and Agrahayan (mid-October to mid-December) are a good time to start winter vegetables. Plant healthy tomato, broccoli and capsicum seedlings. Provide sun, compost and drainage. Stake tomatoes and check under leaves for pests.

---

## 8. Interface text

| Key | BN | EN |
| --- | --- | --- |
| name | আপনার নাম | Your name |
| phone | মোবাইল নম্বর | Mobile number |
| service | কোন সেবা চান | Service needed |
| location | ঠিকানা বা এলাকা | Location |
| area | জায়গার আনুমানিক আকার | Approximate area |
| message | আপনার কথা লিখুন | Your message |
| photo | ছবি যোগ করুন (ঐচ্ছিক) | Add a photo (optional) |
| send | অনুরোধ পাঠান | Send request |
| success | ধন্যবাদ। আপনার অনুরোধ পেয়েছি, আমরা যোগাযোগ করব। | Thank you. We have your request and will contact you. |
| error | পাঠানো যায়নি। আবার চেষ্টা করুন বা হোয়াটসঅ্যাপ করুন। | Could not send. Try again or use WhatsApp. |
| aiNote | এআই-এর ধারণা ভুল হতে পারে; গুরুতর সমস্যায় বিশেষজ্ঞের পরামর্শ নিন। | AI can be wrong; ask an expert about serious problems. |
| privacy | আপনার তথ্য শুধু সেবা দেওয়ার কাজে ব্যবহার করা হবে। | Your details are used only to provide the service. |
| notFound | পাতাটি পাওয়া যায়নি। প্রথম পাতায় ফিরে যান। | Page not found. Return to the home page. |

The `/privacy` page states: what the form and Plant Doctor collect, which outside services receive it (name the ones actually used), and how to ask for deletion by email.

---

## 9. Forms and Plant Doctor

**Enquiry form.** Required: name, phone, service. Optional: location, area, message, photo (JPG, PNG, WebP, up to 5 MB). Accept Bangladeshi mobile numbers with or without +88, in Bangla or English digits. Show errors beside fields. Add a honeypot field. Keep input on failure.

- With `formEndpoint`: POST multipart data, show success only on a 2xx response.
- Without it: open `https://wa.me/8801739203981?text=<encoded fields>` and tell the user to press send and attach the photo in WhatsApp. Do not claim the request was received.

**Plant Doctor.** Audit the existing code first. The AI key stays in a serverless function on the current host or a Cloudflare Worker.

```text
POST /api/plant-doctor   body: image (max 5 MB), lang: bn|en
200  { "isPlant": true, "plant": "", "problem": "", "confidence": "low|medium|high",
       "steps": [""], "askExpert": true }
Errors: 400 invalid image, 429 too many requests, 500 service failure
```

Compress the image in the browser, remove location metadata, limit requests per visitor, store no photos, and give no pesticide doses. Show the `aiNote` with every result and a WhatsApp expert button. If a key is found in client code or Git history, stop and tell the owner to revoke it.

---

## 10. SEO

| Page | BN title | EN title |
| --- | --- | --- |
| Home | ধানসিঁড়ি গার্ডেন \| ল্যান্ডস্কেপ ও ছাদবাগান | Dhanshiri Garden \| Landscape and Rooftop Gardens |
| Rooftop | ঢাকায় ছাদবাগান নির্মাণ \| ধানসিঁড়ি | Rooftop Gardens in Dhaka \| Dhanshiri |
| Landscape | ল্যান্ডস্কেপ ডিজাইন \| ধানসিঁড়ি | Landscape Design in Bangladesh \| Dhanshiri |
| Lawn | কার্পেট ঘাসের লন \| ধানসিঁড়ি | Carpet Grass Lawns \| Dhanshiri |
| Vertical | ভার্টিক্যাল গার্ডেন \| ধানসিঁড়ি | Vertical Gardens \| Dhanshiri |
| Care | বাগান পরিচর্যা সেবা \| ধানসিঁড়ি | Garden Care \| Dhanshiri |
| Plant Doctor | উদ্ভিদ ডাক্তার \| ধানসিঁড়ি | AI Plant Doctor \| Dhanshiri |

- Meta description: the page intro, shortened to about 155 characters.
- Keep existing keywords and meta tags that still apply.
- Canonical, `hreflang` (bn, en, x-default), Open Graph, sitemap, robots.
- JSON-LD: `LandscapingBusiness` for each address, `Service`, `FAQPage`, `Article`, `BreadcrumbList`.

## 11. Quality targets

- Mobile LCP under 2.5 s, INP under 200 ms, CLS under 0.1.
- Lighthouse mobile: 90+ performance, 95+ accessibility, SEO and best practices.
- WCAG 2.2 AA: keyboard, focus, contrast, alt text, correct `lang`.
- Analytics events: `call_click`, `whatsapp_click`, `form_submit`, `plant_doctor_use`, `language_switch`.

---

## 12. Phase commands

Give these to `agy` one at a time. Approve each before the next.

**Phase 0: audit**
```text
Read REDESIGN.md completely. Audit this repository: framework, package manager, build command, host and deploy triggers, production branch, routes, anchors, content, images, forms, analytics, Plant Doctor code and any exposed secrets. Check that pushing a `redesign` branch will not deploy to production. Create AGENTS.md from section 0.2. Change no website code. Report a plan and wait.
```

**Phase 1: foundation**
```text
Create branch redesign and tag the current production commit as pre-redesign. Implement sections 3, 5 and 6: settings, content files, tokens, fonts, layout and components. Build, check all widths, report.
```

**Phase 2: home and contact**
```text
Implement section 7.1, the Contact page, sections 8 and 9 form behaviour, and the mobile action bar in Bangla and English. Build, show a preview, report.
```

**Phase 3: services and content**
```text
Implement sections 7.2 to 7.5 and all routes in section 4. Migrate real existing photos and articles. Hide anything without data. Build and report.
```

**Phase 4: Plant Doctor**
```text
Implement section 9 Plant Doctor securely. Tell me exactly which environment variables to add on the host. Never ask me to paste a key into chat or code. Test errors and limits.
```

**Phase 5: SEO and quality**
```text
Implement sections 10 and 11. Map old URLs to new ones. Run Lighthouse, accessibility, broken-link and secret checks. Fix failures and report scores.
```

**Phase 6: launch**
```text
List every change, open risk and the rollback steps. Open a pull request from redesign to production. Do not merge until I say yes.
```

## 13. Definition of done

- [ ] Old links open
- [ ] Phone, WhatsApp and form work on a real phone
- [ ] Bangla renders correctly on Android and iPhone
- [ ] No placeholder text, invented claim, console error or exposed key
- [ ] No horizontal scroll at any test width
- [ ] Rollback to `pre-redesign` is documented

## 14. Owner inputs (the build works without them)

Real project photos and permissions, Amir Ali's biography and photo, social links, reviews, confirmation of stats, free consultation, care tiers and blog drafts, a form service, a Plant Doctor API account, and font licence.
