# Air Bounce — Website Redesign (React + TypeScript + Tailwind + Motion)

A redesign of **theairbounce.com** with the **same structure and the same text content**, but with a bright, playful look and a lot more animation.

**Only these 4 tools are used:** React, TypeScript, Tailwind CSS, Motion.
No Lenis, no three.js, no React Router, no cursor animation.

Follow the steps in order. Every step tells you **which file to create** and gives you the **full code to paste**. After most steps your page gets one new section, so you can see progress in the browser.

> Tested with: Node 22, React 19, Vite 8, Tailwind CSS 4, Motion 15, TypeScript 7. The project type-checks and builds without errors.

---

## What you will build (page order, same as the original site)

| # | Section | Main animation idea |
|---|---------|---------------------|
| – | Top offer bar | Text scrolls right to left forever |
| – | Header | Floating pill, hides on scroll down, full-screen circle-reveal menu on mobile |
| 1 | Hero | Full-screen video that **shrinks into a rounded card** while you scroll, bouncing headline, scrolling attraction strip |
| 2 | Reviews | Cards bob up and down in a **wave** (like the Framer testimonial-wave) |
| 3 | Non-Stop Fun | Paragraph **lights up word by word** while scrolling, parallax photos |
| 4 | Our Branches | Big heading, cards flip up with a spring bounce |
| 5 | Gallery (Surat + Jodhpur) | **Parallax columns**, click a photo to fly it into a lightbox, Load More |
| 6 | Attractions | Pinned screen: a **deck of photo cards** flies away one by one while the text and background color change |
| 7 | Tickets | A **3D ticket** that flips up while scrolling, shine sweep, spinning stamp, falling confetti |
| 8 | About Us | Wobbling blob photo + text |
| 9 | FAQs | Smooth accordion |
| 10 | Contact Us | Form + branch cards |
| – | Footer | Wave edge, plain (non-clickable) text, cancellation policy |

**Note about pages:** the original site has separate pages (About, FAQs, Contact). Because we are not using React Router, they are **sections of one page** and the menu scrolls to them (`#about`, `#faqs`, `#contact`).

---

## Folder structure you will end with

```
air-bounce/
├── index.html
├── vite.config.ts
├── package.json
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── assets/               ← YOUR images + video
    ├── data/
    │   └── content.ts        ← ALL text
    └── components/
        ├── Icons.tsx          ├── Reveal.tsx        ├── WordReveal.tsx
        ├── Wave.tsx           ├── AnnouncementBar.tsx├── Header.tsx
        ├── Hero.tsx           ├── Reviews.tsx       ├── NonStopFun.tsx
        ├── Branches.tsx       ├── Gallery.tsx       ├── SuratGallery.tsx
        ├── JodhpurGallery.tsx ├── Attractions.tsx
        ├── Tickets.tsx        ├── About.tsx         ├── Faq.tsx
        └── Contact.tsx        └── Footer.tsx
```

Rule used everywhere: **one component = one file = one job**, and **all text lives in `content.ts`**, all pictures in `src/assets`, so changing words never means touching animation code.


---

## Step 1 — Create the project

You need **Node.js 20.19 or newer** (check with `node -v`). Open a terminal and run:

```bash
npm create vite@latest air-bounce -- --template react-ts
cd air-bounce
npm install
```

If the Vite wizard asks questions, choose **React → TypeScript**.


---

## Step 2 — Install Tailwind CSS and Motion

```bash
npm install motion tailwindcss @tailwindcss/vite
```

- `tailwindcss` + `@tailwindcss/vite` → styling with utility classes
- `motion` → all animations (we import from `"motion/react"`)

Nothing else is installed.


---

## Step 3 — Delete the files we do not need

Vite creates demo files. Remove them:

```bash
# Mac / Linux
rm -rf src/App.css src/assets public/icons.svg
mkdir -p src/components src/data src/assets   # src/assets: your own images go here

# Windows (PowerShell)
Remove-Item -Recurse -Force src/App.css, src/assets, public/icons.svg
mkdir src/components, src/data, src/assets
```

Keep `public/favicon.svg`.


---

## Step 4 — Connect Tailwind in Vite

This one line (`tailwindcss()`) turns Tailwind on.

Create / replace **`vite.config.ts`** and paste:

```ts
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```


---

## Step 5 — Page shell + fonts

We load two Google fonts: **Fredoka** (round, playful headings) and **DM Sans** (easy-to-read body text).

Create / replace **`index.html`** and paste:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta
      name="description"
      content="India's Largest Bouncy Castle & Much More! Air Bounce in Surat and Jodhpur."
    />
    <title>Home | Air Bounce</title>

    <!-- Fonts: Fredoka (headings) + DM Sans (body) -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fredoka:wght@500;600;700&display=swap"
      rel="stylesheet"
    />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```


---

## Step 6 — Colors, fonts and global styles

`@theme` creates our brand colors. After this, classes like `bg-sky`, `text-ink`, `bg-sun`, `bg-coral`, `bg-mint` and `font-display` work everywhere.
To re-brand the whole site, change the hex values here.

Create / replace **`src/index.css`** and paste:

```css
@import "tailwindcss";

/* ---------- Design tokens (colors + fonts) ---------- */
@theme {
  --color-ink: #14213d;      /* deep navy: text + dark sections */
  --color-sky: #38a8ff;      /* main brand blue */
  --color-sky-soft: #e6f4ff; /* light blue page background */
  --color-sun: #ffc83d;      /* yellow accent */
  --color-coral: #ff5d5d;    /* red/pink accent */
  --color-mint: #2ec4a6;     /* green accent */

  --font-display: "Fredoka", system-ui, sans-serif;
  --font-body: "DM Sans", system-ui, sans-serif;
}

html {
  scroll-behavior: smooth;
}

body {
  background: var(--color-sky-soft);
  color: var(--color-ink);
  font-family: var(--font-body);
  overflow-x: hidden;
}

/* Section links should not hide under the sticky header */
section[id] {
  scroll-margin-top: 4.5rem;
}
```


---

## Step 7 — Entry file

Starts React and loads the CSS. You normally never change this file again.

Create / replace **`src/main.tsx`** and paste:

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```


---

## Step 8 — Start with an empty App.tsx

Create **`src/App.tsx`** with this small starter. Each next step tells you what to add to it.

```tsx
import { MotionConfig } from 'motion/react'

export default function App() {
  return (
    // reducedMotion="user": people who turned off animations in their
    // device settings get a calmer site automatically.
    <MotionConfig reducedMotion="user">
      {/* TOP: AnnouncementBar, Header go here */}

      <main>
        {/* SECTIONS go here, in order */}
      </main>

      {/* BOTTOM: Footer goes here */}
    </MotionConfig>
  )
}
```

Now run the dev server and keep it open while you work:

```bash
npm run dev
```


---

## Step 9 — All website text

Every heading, review, FAQ answer, phone number and link from the original site is stored here. **Pictures are not stored here** — each component imports its own pictures from `src/assets` (next step).

> The "Contact" form and the footer use this file too. Change a word here and it changes everywhere.

Create / replace **`src/data/content.ts`** and paste:

```ts
// ALL website text and image links live here.
// To change a heading, a review or a photo, edit this file only.

// ALL website text lives here. Images are NOT here: each component
// imports its own pictures from src/assets.

export const links = {
  bookingSurat: 'https://link.district.in/DSTRKT/e00ahlj5',
  bookingJodhpur: 'https://link.district.in/DSTRKT/1qqvxium',
  youtube: 'https://www.youtube.com/@AirBounceIndia',
  facebook: 'https://www.facebook.com/share/1A9WidFmuz/?mibextid=wwXIfr',
  instagram: 'https://www.instagram.com/airbounceindia?igsh=Y2ZyZzFzcmcwano0',
  privacy: 'https://theairbounce.com/privacy-policy/',
  terms: 'https://theairbounce.com/terms-conditions/',
  developer: 'https://webtekinc.in/',
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Booking', href: links.bookingSurat, external: true },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Contact Us', href: '#contact' },
]

export const announcement =
  'Jump With Airbounce Every Wednesday Offer Price Will Be 600 on Venue — Your Wednesday Becomes Bouncyday'

export const hero = {
  title: 'India’s Largest Bouncy Castle & Much More!',
}

export const reviews = [
  'The Castle Orient setup was vibrant, safe, and full of fun energy. Kids couldn’t get enough of it! The whole experience was smooth, well-organized, and perfect for parties.',
  'All the kids had a blast — safe, colorful, and perfectly managed. The setup was quick, and the Air Bounce team was super friendly. Totally worth it for any event!',
  'Castle Orient looked stunning and kept kids entertained for hours. The staff was punctual and professional. Highly recommend Air Bounce for any celebration!',
  'Our children couldn’t stop jumping and playing. The quality and safety measures were top-notch. Air Bounce made our family event super fun and memorable!',
]

export const nonStopFun = {
  title: 'Non-Stop Fun Awaits You',
  text: 'At Air Bounce, fun knows no limits! Feel the thrill, laughter, and joy rise with every bounce — where the sky isn’t the limit, it’s just the beginning. With Air Bounce, every jump feels like flying — safe, colorful, and full of fun! It’s a sky full of smiles and excitement for kids and families alike.',
}

export const events = {
  title: 'Our Branches',
  subtitle: 'Get Ready to Jump, Get Ready for Joy!',
  bookLabel: 'Book Ticket',
}

export const branches = [
  {
    name: 'SURAT',
    lines: ['Opp. Mahaveer University, vesu, surat'],
    bookingUrl: links.bookingSurat,
  },
  {
    name: 'Jodhpur',
    lines: ['airbouncerajasthan@gmail.com', '(7300) 010-394'],
    bookingUrl: links.bookingJodhpur,
  },
  { name: 'Vadodara', comingSoon: true },
  { name: 'Rajkot', comingSoon: true },
]


export const suratGallery = {
  title: 'A Gallery of Happiness & High Jumps',
  shareLabel: 'Share your pictures',
}

export const jodhpurGallery = {
  title: 'A Gallery of Happiness & High Jumps - Jodhpur',
  shareLabel: 'Share your pictures',
  loadMoreLabel: 'Load More',
}

export const attractions = {
  title: 'Attractions & Experiences',
  items: [
    {
      title: 'Inflatable Obstacle Course',
      text: 'Get ready to race, climb, crawl, and conquer! Our Inflatable Obstacle Course is packed with tunnels, walls, hurdles, and bouncy challenges that test your speed, agility, and endurance. Whether you’re competing against friends or just having fun, this high-energy course guarantees non-stop action and laughter for all ages.',
      color: 'bg-sun',
      hex: '#ffc83d',
    },
    {
      title: 'World’s Largest Bounce Castle',
      text: 'Step into bounce heaven inside the World’s Largest Bounce Castle — a gigantic inflatable wonderland filled with oversized slides, bounce zones, ball pits, and interactive surprises! With towering turrets and colorful castle walls, this larger-than-life inflatable is perfect for kids and adults who want to bounce, jump, and laugh like never before.',
      color: 'bg-sky',
      hex: '#38a8ff',
    },
    {
      title: 'Inflatable Sports Arena',
      text: 'Game on! Our Inflatable Sports Arena is your all-in-one playground for bouncing versions of soccer, basketball, dodgeball, and more. Team up with friends or challenge your rivals in this energetic, soft-walled arena designed for safe, high-flying sports fun. Great for friendly competition and perfect for groups and parties!',
      color: 'bg-mint',
      hex: '#2ec4a6',
    },
    {
      title: 'Giant Slide',
      text: 'Take the plunge on our thrilling Giant Inflatable Slide! Towering above the park, this colorful slide offers a heart-racing climb followed by a fast, bouncy ride down. It’s the ultimate rush for thrill-seekers of all ages — the bigger the slide, the bigger the smile!',
      color: 'bg-coral',
      hex: '#ff5d5d',
    },
  ],
}

export const tickets = {
  label: 'Tickets',
  title: 'India’s Largest Bounce Castle – Officially a Record Breaker!',
  subtitle: 'A record-breaking space where fun, laughter, and memories never stop.',
  text: 'Safe, exciting, and full of color — a record-breaking adventure that brings joy to every age.',
  bookLabel: 'Book Ticket',
}

export const about = {
  title: 'About us',
  heading: '🌟 AirBounce – The World’s Largest Inflatable Theme Park! 🌟',
  intro: [
    'Welcome to AirBounce, the ultimate inflatable adventure and the world’s largest inflatable theme park — where fun takes flight and gravity is just a suggestion!',
    'Spread across a massive area filled with giant inflatables, AirBounce is a one-of-a-kind experience for kids, teens, and adults. Whether you’re a thrill-seeker, a competitive spirit, or just here for the laughs, AirBounce is packed with something for everyone!',
  ],
  outro:
    'At AirBounce, we believe in fun without limits. With safety-first designs, trained staff, and activities for all ages, it’s not just a theme park – it’s a place where unforgettable memories are made, one bounce at time..',
  contactLabel: 'Contact Us',
}

export const faqs = {
  title: 'Frequently Ask Questions',
  items: [
    {
      q: 'What time should I arrive?',
      a: ['Please arrive in advance of your session start time with your QR code printed or ready to show on your phone. This can be found from your confirmation email. We’ll then exchange your tickets for wristbands so you’re ready to enter your session at your scheduled time.'],
    },
    {
      q: 'Is there an age limit?',
      a: ['There is no age limit. Age is just a number because “Dil toh bachcha hai ji.”'],
    },
    {
      q: 'Do all children need to be accompanied by an adult?',
      a: ['Children upto 3 years must be accompanied by a guardian/parent.'],
    },
    {
      q: 'I’m a parent, do I need a ticket?',
      a: ['Yes, parents or guardians need to purchase a ticket to enter the play area and supervise their children.', 'There is also a special children’s zone designed for kids to play safely while parents relax and watch over them.'],
    },
    {
      q: 'Are there any weight/height restrictions?',
      a: ['Yes. All of our attractions have a maximum weight 120kg. The World’s Largest airbounce House has a maximum height limit of 85 inches (7′ feet 1″ inch) and all other attractions have a maximum height limit of 76 inches (6′ feet 4″ inch). Weight scales and other measuring devices will be available on site should you require to use them. Guests who exceed these limits cannot participate. A minimum height restriction of 36 inches (3′) feet applies at our slide and our ‘Giant’ obstacle course.'],
    },
    {
      q: 'How long does each session last?',
      a: [],
      bullets: [
        { title: 'On weekdays,', text: 'you get unlimited time access from park open time to close time.' },
        { title: 'On weekends (Saturday/Sunday),', text: 'there is a dedicated slot of 1.5 hours.' },
      ],
      after: 'There will also be plenty of seating, shaded areas, and food vendors for those who want some downtime, and spectators who want to kick back and watch the fun unfold.',
    },
    {
      q: 'What do I need to wear to take part?',
      a: ['Socks must be worn at all times on the inflatables. There will be a covered inflatable ‘shoe zone’ to leave shoes before you enter.', 'Please keep an eye on the weather and dress appropriately. If the sun is out we suggest wearing knee or full-length pants to minimize exposed skin and sunburn. Light/thin activewear rather than jeans will keep you cooler and give you the most flexibility on the inflatables. Sun visors, sunscreen and extra refreshments are also recommended items to pack.', 'The inflatables might be a little wet if there has been rain, or from morning dew at our morning session so we recommend bringing a change of clothes.'],
    },
    {
      q: 'What happens if I can’t find my child?',
      a: ['If you are unable to find your child please contact a member of staff who will be able to issue a “Lost Child” alert via our radio system. Our staff may ask for some details such as a description of your child, what they are wearing, and where they were last seen. Once the alert has been broadcast and the child has been found, they will be escorted to the Parent & Child Meetup Point where they can be reunited with a parent or guardian.'],
    },
    {
      q: 'What happens if my child can’t find me?',
      a: ['If a child is unable to find their parent or guardian, they should approach a member of staff who will be able to raise a “Lost Parent” alert and safely escort the child to the Parent & Child Meetup Point where they will be monitored by staff until a parent or guardian is available to sign the child out. The child may be asked for a description of the parent, along with what they are wearing and where they were last seen.'],
    },
    {
      q: 'What goes on inside the airbounce?',
      a: ['Inside theairbounce house we have inflatable activities and challenges (basketball hoops, obstacle runs etc), inflatable chill out areas (big boats, oversized sofas, palm trees etc), inflatable animals and characters for you to grab a photo with, slides, ball pits and all manner of awesome entertainment.', 'Inside the AirBounce house, kids can enjoy lots of fun, jumping, and laughter with these exciting inflatable attractions:'],
      bullets: [
        { title: 'Inflatable Activities & Challenges', text: 'Kids can play fun inflatable games like basketball hoops, obstacle runs, and easy challenges that are safe, exciting, and full of energy.' },
        { title: 'Bounce Castle & Obstacle Fun', text: 'Big bouncy castles and obstacle courses let kids jump, crawl, climb, and slide while racing with friends and having loads of fun.' },
        { title: 'Slides & Play Zones', text: 'From colorful slides to ball pits and play areas, kids can slide, jump, and play freely in a joyful and playful environment.' },
        { title: 'Chill-Out & Photo Areas', text: 'When it’s time to rest, kids can relax on soft inflatable sofas, boats, and palm-tree areas, and take fun photos with cute inflatable animals and characters.' },
      ],
    },
    {
      q: 'Do we need to be super-fit to attend?',
      a: ['Absolutely not. The airbounce experience can be as high energy or as low energy as you want. Come in and jump around, or chill out on one of our inflatables the whole time, watching the airbounce world. It’s entirely up to you!'],
    },
    {
      q: 'What happens if it’s raining? Will the event still go ahead?',
      a: ['The safety of our customers and staff comes first and in the case of thunderstorms, heavy rain, strong winds or other adverse weather conditions that would pose a risk we reserve the right to postpone, reschedule, cancel or alter elements of the event or individual sessions.', 'You can read more about cancellation policies in the Cancellation & Refund Policy below.'],
    },
    {
      q: 'How much is parking?',
      a: ['Parking will be available on or close to the event site. Please note, some venues may charge an additional fee for parking.', 'If a parking charge does apply, cash will be accepted and you will be notified in advance via our event guide.'],
    },
    {
      q: 'What if I’m late to my session?',
      a: ['Showing up late to your session will not prohibit you from being able to enter, however your 1.5 hour session will not be extended further than the original ending time. Additionally, if you miss your allotted theairbounce House timeslot you will not be able to join another one.'],
    },
  ] as {
    q: string
    a: string[]
    bullets?: { title: string; text: string }[]
    after?: string
  }[],
}

export const contact = {
  title: 'Contact Us',
  subtitle: 'Get in touch with us',
  reachTitle: 'Reach Us',
  submitLabel: 'SUBMIT',
  fields: [
    { name: 'name', label: 'FULL NAME*', type: 'text', required: true },
    { name: 'email', label: 'EMAIL ADDRESS*', type: 'email', required: true },
    { name: 'mobile', label: 'MOBILE NUMBER*', type: 'tel', required: true },
    { name: 'age', label: 'AGE*', type: 'number', required: true },
    { name: 'city', label: 'CITY*', type: 'text', required: true },
    { name: 'subject', label: 'SUBJECT*', type: 'text', required: true },
  ],
  messageLabel: 'MESSAGE',
  addressLabel: 'Address',
}

export const footer = {
  phone: '+91 (9070) 890-709',
  phoneHref: 'tel:+919070890709',
  email: 'airbounce01@gmail.com',
  updatesTitle: 'Get Event updates',
  linksTitle: 'Links',
  // Plain text on purpose: the footer links are not clickable.
  links: ['About Us', 'Cancellation & Refund Policy', 'Privacy Policy', 'Terms & Conditions'],
  addresses: [
    {
      city: 'Surat',
      place: 'Airbounce surat opp. Bhagwan mahaveer college',
      mapUrl: 'https://maps.app.goo.gl/N9taovRTbVvJ5zTR8?g_st=aw',
      email: 'airbounce01@gmail.com',
      phone: '+91 (9070) 890-709',
      phoneHref: 'tel:+919070890709',
    },
    {
      city: 'Jodhpur',
      place: 'AirBounce, Jodhpur',
      mapUrl: 'https://maps.app.goo.gl/RpJKszMPioJCLYzR9?g_st=aw',
      email: 'airbouncerajasthan@gmail.com',
      phone: '+91 (7300) 010-394',
      phoneHref: 'tel:+917300010394',
    },
  ],
  policyTitle: 'Cancellation& Refund Policy:',
  policy: [
    { title: '1. No Cancellation / No Refund', text: 'Once tickets are booked, no cancellation or refund will be permitted under any circumstances.' },
    { title: '2. Postponement or Cancellation by Air Bounce', text: 'In the rare case that an event or session is postponed, rescheduled, or cancelled by Air Bounce due to unforeseen circumstances (such as technical issues, weather conditions, or safety concerns), customers will be offered either: A rescheduled ticket for another available date and time, or A full refund of the ticket amount.' },
    { title: '3. Refund Timeline', text: 'If a refund is applicable, it will be processed within a reasonable timeframe through the original mode of payment.' },
    { title: '4. Final Decision', text: 'All decisions regarding cancellations, rescheduling, or refunds made by Air Bounce shall be final and binding.' },
  ],
  copyright: 'COPYRIGHT 2026 AIR BOUNCE',
  developedBy: 'Developed & Designed by',
  developerName: 'Webtek Digital Pvt. Ltd.',
}
```


---

## Step 10 — Add your images to src/assets

Copy all your pictures and the video into **`src/assets`**. Use **exactly these file names**, because the components import them by name:

| Used in | File names |
|---------|------------|
| Header logo | `air-bounce-1.svg` |
| Footer logo | `Footer-log.svg` |
| Hero | `The-Air-Bounce.mp4` (video), `Rectangle-1569.png` (video poster) |
| Non-Stop Fun (3 round photos) | `Ellipse-8.png`, `Ellipse-11.png`, `Ellipse-10.png` |
| Attractions (in this order) | `Inflatable-Obstacle-Course.png`, `Giant-bouncy-castle.png`, `Sports-arena.png`, `Giant-Slide2.png` |
| Tickets | `cartoom0.png`, `Adobe-Express-file-2.png` |
| About | `WhatsApp-Image-2025-12-24-at-11.03.17-PM.jpeg` |
| Surat gallery (6) | `UNR02515.jpg`, `UNR02129.jpg`, `UNR02177-rotated.jpg`, `UNR02462-rotated.jpg`, `UNR02173-rotated.jpg`, `UNR02223.jpg` |
| Jodhpur gallery (19) | `DSC09941.jpeg`, `DSC09940.jpeg`, `DSC00098.jpeg`, `IMG_0516.png`, `IMG_0515.png`, `IMG_0514.png`, `IMG_0512.png`, `IMG_0511.png`, `IMG_0510.png`, `DSC09943.jpeg`, `DSC09952.jpeg`, `DSC09949.jpeg`, `DSC09948.jpeg`, `DSC09946.jpeg`, `DSC09944.jpeg`, `DSC09939.jpeg`, `DSC09938.jpeg`, `DSC00096.jpeg`, `IMG_0513.png` |

How the import looks inside a component:

```tsx
import heroVideo from '../assets/The-Air-Bounce.mp4'
// ...
<video src={heroVideo} />
```

**If one of your files has another name or type**, open the component that imports it and change only the file name in that one `import` line (for example `.png` → `.webp`).

> The project zip contains tiny empty placeholder files with these names so it builds right away. Replace them with your real files (same names). A missing file makes `npm run dev` show an error like *"Failed to resolve import"* that names the file.


---

## Step 11 — Small reusable icons

Inline SVG icons, so we do not need an icon library.

Create / replace **`src/components/Icons.tsx`** and paste:

```tsx
// Small inline SVG icons (no icon library needed).
type IconProps = { className?: string }

export function FacebookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.4H7.7V13h2.7v8h3.1z" />
    </svg>
  )
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function YoutubeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z" />
    </svg>
  )
}

export function ArrowIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function PhoneIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.5.55 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.55 3.5a1 1 0 0 1-.25 1z" />
    </svg>
  )
}
```


---

## Step 12 — Helper: word-by-word headline reveal

**Animation:** each word slides up from behind an invisible mask (a popular Framer-style text reveal). `whileInView` starts it when the heading appears on screen, `once: true` plays it a single time.
Used by most section headings. It watches the whole heading with `useInView` (the words themselves start hidden, so they cannot be watched).

Create / replace **`src/components/WordReveal.tsx`** and paste:

```tsx
import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

type Props = {
  text: string
  className?: string
}

// Headline animation: every word slides up from behind a mask.
// We watch the whole heading (not the words) to know when it is on screen,
// because the words start hidden inside the mask.
export default function WordReveal({ text, className = '' }: Props) {
  const ref = useRef<HTMLHeadingElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const words = text.split(' ')

  return (
    <h2 ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.15em] align-bottom" aria-hidden="true">
          <motion.span
            className="inline-block"
            initial={{ y: '110%' }}
            animate={{ y: inView ? 0 : '110%' }}
            transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </h2>
  )
}
```


---

## Step 13 — Helper: fade-and-lift wrapper

A tiny wrapper that fades its children in while moving them up. Used sparingly (About text).

Create / replace **`src/components/Reveal.tsx`** and paste:

```tsx
import type { ReactNode } from 'react'
import { motion } from 'motion/react'

type Props = {
  children: ReactNode
  delay?: number
  className?: string
}

// Fades + lifts its children into place when they scroll into view.
export default function Reveal({ children, delay = 0, className = '' }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
```


---

## Step 14 — Helper: moving wave edge

**Animation:** an SVG wave that slides sideways forever (`animate={{ x: [...] }}` with `repeat: Infinity`). It is drawn just above the section it belongs to, so sections flow into each other with a wavy border.

Create / replace **`src/components/Wave.tsx`** and paste:

```tsx
import { motion } from 'motion/react'

type Props = {
  // Tailwind text color class. The wave is painted with "currentColor",
  // so pass the SAME color as the section it sits on top of (e.g. "text-ink").
  color: string
}

// A slowly moving wave edge. Place it as the first child of a
// "relative" section: it hangs just above the top edge of that section.
export default function Wave({ color }: Props) {
  return (
    <div className={`pointer-events-none absolute inset-x-0 top-0 -translate-y-[99%] overflow-hidden leading-none ${color}`}>
      <motion.svg
        viewBox="0 0 2880 100"
        preserveAspectRatio="none"
        className="block h-10 w-[200%] md:h-16"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,50 C240,0 480,0 720,50 C960,100 1200,100 1440,50 C1680,0 1920,0 2160,50 C2400,100 2640,100 2880,50 L2880,100 L0,100 Z"
        />
      </motion.svg>
    </div>
  )
}
```


---

## Step 15 — Offer bar

**Animation:** the Wednesday offer text slides from right to left in an endless loop. The sentence is repeated 4 times and the row moves exactly 50%, so the loop has no visible jump.

Create / replace **`src/components/AnnouncementBar.tsx`** and paste:

```tsx
import { motion } from 'motion/react'
import { announcement } from '../data/content'

// Top yellow strip with the Wednesday offer, scrolling from right to left.
export default function AnnouncementBar() {
  // The sentence is rendered 4 times; sliding the row by exactly 50% shows the same thing again,
  // so the loop never shows a gap.
  const items = [0, 1, 2, 3]

  return (
    <div className="overflow-hidden bg-sun py-2 text-sm font-bold text-ink">
      <motion.div
        className="flex w-max whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
      >
        {items.map((i) => (
          <span key={i} className="flex items-center gap-12 pr-12">
            {announcement}
            <span aria-hidden="true">🎈</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
```

**Add to `App.tsx`:**

```tsx
import AnnouncementBar from './components/AnnouncementBar'
// ... in the TOP area
<AnnouncementBar />
```


---

## Step 16 — Header and mobile menu

**Animations:**
- The floating pill hides when you scroll down and returns when you scroll up (`useMotionValueEvent` on `scrollY`).
- On mobile the 3 lines of the menu button turn into an X, and the menu opens like a growing circle (`clipPath`) with links that slide in one by one (`AnimatePresence`).

Create / replace **`src/components/Header.tsx`** and paste:

```tsx
import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { navLinks, links } from '../data/content'
import logo from '../assets/air-bounce-1.svg'

export default function Header() {
  const [hidden, setHidden] = useState(false) // slides away while scrolling down
  const [menuOpen, setMenuOpen] = useState(false) // mobile full-screen menu
  const { scrollY } = useScroll()

  // Hide the header when scrolling down, show it again when scrolling up.
  useMotionValueEvent(scrollY, 'change', (current) => {
    const previous = scrollY.getPrevious() ?? 0
    setHidden(current > previous && current > 200)
  })

  return (
    <>
      {/* h-0 wrapper: the header floats over the hero instead of pushing it down */}
      <div className="sticky top-3 z-50 h-0 px-3">
        <motion.header
          animate={{ y: hidden && !menuOpen ? -120 : 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex max-w-6xl items-center justify-between rounded-full bg-white/90 px-5 py-2.5 shadow-lg shadow-sky/20 backdrop-blur"
        >
          <a href="#home" aria-label="Air Bounce home">
            <img src={logo} alt="Air Bounce" className="h-10 w-auto" />
          </a>

          {/* Desktop menu */}
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                className="rounded-full px-4 py-2 text-sm font-bold transition-colors hover:bg-sky-soft"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={links.bookingSurat}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full bg-coral px-5 py-2.5 text-sm font-bold text-white transition-transform hover:scale-105 md:block"
          >
            Booking
          </a>

          {/* Mobile menu button (3 lines that turn into an X) */}
          <button
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Menu"
            className="relative grid h-11 w-11 place-items-center rounded-full bg-ink md:hidden"
          >
            <motion.span
              className="absolute h-0.5 w-5 bg-white"
              animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 0 : -6 }}
            />
            <motion.span className="absolute h-0.5 w-5 bg-white" animate={{ opacity: menuOpen ? 0 : 1 }} />
            <motion.span
              className="absolute h-0.5 w-5 bg-white"
              animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? 0 : 6 }}
            />
          </button>
        </motion.header>
      </div>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-5 bg-sky"
            initial={{ clipPath: 'circle(0% at 90% 5%)' }}
            animate={{ clipPath: 'circle(150% at 90% 5%)' }}
            exit={{ clipPath: 'circle(0% at 90% 5%)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {navLinks.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-display text-5xl font-semibold text-white"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1, transition: { delay: 0.25 + i * 0.07 } }}
              >
                {item.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
```

**Add to `App.tsx`:**

```tsx
import Header from './components/Header'
// ... in the TOP area, below <AnnouncementBar />
<Header />
```


---

## Step 17 — Hero

**Animations:**
- The section is taller than the screen (`h-[180vh]`) and its inner part is `sticky`. While you scroll, the full-screen video **shrinks and gets rounded corners** and the headline fades up (`useScroll` + `useTransform`).
- Headline words fall from above and bounce (`type: 'spring'`).
- A yellow strip with the attraction names scrolls forever at the bottom.

Create / replace **`src/components/Hero.tsx`** and paste:

```tsx
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { attractions, hero, links } from '../data/content'
import heroVideo from '../assets/The-Air-Bounce.mp4'
import heroPoster from '../assets/Rectangle-1569.png'
import { ArrowIcon } from './Icons'

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  // The section is taller than the screen. While you scroll through it,
  // the full-screen video shrinks into a rounded card and the text fades up.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 0.78])
  const videoRadius = useTransform(scrollYProgress, [0, 1], [0, 64])
  const textY = useTransform(scrollYProgress, [0, 0.7], [0, -160])
  const textOpacity = useTransform(scrollYProgress, [0.4, 0.8], [1, 0])

  const words = hero.title.split(' ')
  // Attraction names are reused for the scrolling strip at the bottom.
  const strip = attractions.items.map((item) => item.title)

  return (
    <section id="home" ref={sectionRef} className="relative h-[180vh] bg-sky-soft">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        {/* Full-screen video that shrinks while scrolling */}
        <motion.div
          style={{ scale: videoScale, borderRadius: videoRadius }}
          className="absolute inset-0 overflow-hidden bg-ink"
        >
          <video
            className="h-full w-full object-cover"
            src={heroVideo}
            poster={heroPoster}
            autoPlay
            muted
            loop
            playsInline
          />
          {/* Dark gradient so the white text is always readable */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-ink/50" />
        </motion.div>

        {/* Headline + button */}
        <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-10 px-5 text-center">
          <h1
            className="mx-auto max-w-5xl font-display text-5xl font-bold leading-[1.05] text-white sm:text-7xl lg:text-8xl"
            aria-label={hero.title}
          >
            {words.map((word, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                className="mr-[0.25em] inline-block"
                initial={{ y: -300, opacity: 0, rotate: -12 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                transition={{ type: 'spring', bounce: 0.55, duration: 1.4, delay: 0.3 + i * 0.12 }}
              >
                {/* Words with "&" or "More!" get the sun color */}
                <span className={word === '&' || word === 'More!' ? 'text-sun' : ''}>{word}</span>
              </motion.span>
            ))}
          </h1>

          <motion.a
            href={links.bookingSurat}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-coral px-9 py-4 text-lg font-bold text-white shadow-xl"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', bounce: 0.6, delay: 1.6 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
          >
            Book Ticket
            <ArrowIcon className="h-5 w-5" />
          </motion.a>
        </motion.div>

        {/* Scrolling strip at the bottom */}
        <div className="absolute inset-x-0 bottom-0 z-10 overflow-hidden bg-sun py-3 font-display text-xl font-semibold text-ink">
          <motion.div
            className="flex w-max whitespace-nowrap"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
          >
            {[0, 1, 2, 3].map((copy) => (
              <div key={copy} className="flex">
                {strip.map((name) => (
                  <span key={name} className="pr-10">
                    {name} <span className="text-coral">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
```

**Add to `App.tsx`:**

```tsx
import Hero from './components/Hero'
// ... inside <main>
<Hero />
```


---

## Step 18 — Reviews (wave)

**Animation (inspired by the Framer testimonial-wave):** every card moves up and down forever, and each card starts a little later than the previous one (`delay: i * 0.45`). Together they form a moving wave.
There are **two nested `motion.div`s on purpose**: the outer one does the endless wave, the inner one does the one-time entrance. Two animations on the same element would fight each other.

Create / replace **`src/components/Reviews.tsx`** and paste:

```tsx
import { motion } from 'motion/react'
import { reviews } from '../data/content'
import WordReveal from './WordReveal'

// Card colors, used in order.
const cardColors = ['bg-white', 'bg-sun', 'bg-white', 'bg-mint/30']

export default function Reviews() {
  return (
    <section className="relative px-5 py-24">
      <WordReveal text="Reviews" className="mb-14 text-center font-display text-6xl font-bold sm:text-8xl" />

      {/* On phones the cards scroll sideways, on desktop they sit in one row */}
      <div className="mx-auto flex max-w-7xl snap-x gap-5 overflow-x-auto px-2 pb-10 pt-10 lg:grid lg:grid-cols-4 lg:overflow-visible">
        {reviews.map((text, i) => (
          // Outer div: bobs up and down. Each card starts a little later
          // than the one before, so together they make a wave.
          <motion.div
            key={i}
            className="w-72 shrink-0 snap-center lg:w-auto"
            animate={{ y: [0, -28, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: i * 0.45 }}
          >
            {/* Inner div: slides in once when scrolled into view */}
            <motion.div
              className={`relative h-full rounded-[2rem] p-7 shadow-xl shadow-sky/20 ${cardColors[i % cardColors.length]}`}
              initial={{ opacity: 0, y: 80, rotate: i % 2 === 0 ? -6 : 6 }}
              whileInView={{ opacity: 1, y: 0, rotate: i % 2 === 0 ? -2 : 2 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ type: 'spring', bounce: 0.4, duration: 1, delay: i * 0.12 }}
              whileHover={{ rotate: 0, scale: 1.04 }}
            >
              <span className="font-display text-7xl leading-none text-coral" aria-hidden="true">
                “
              </span>
              <p className="-mt-3 text-base font-medium leading-relaxed">{text}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
```

**Add to `App.tsx`:**

```tsx
import Reviews from './components/Reviews'
// ... inside <main>, after <Hero />
<Reviews />
```


---

## Step 19 — Non-Stop Fun

**Animations:**
- The paragraph is split into words. Each word moves from 20% to 100% opacity as you scroll past it (`useTransform`), so the text "reads itself".
- The three round photos move at different speeds (parallax).

Create / replace **`src/components/NonStopFun.tsx`** and paste:

```tsx
import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { nonStopFun } from '../data/content'
import circle1 from '../assets/Ellipse-8.png'
import circle2 from '../assets/Ellipse-11.png'
import circle3 from '../assets/Ellipse-10.png'

const circleImages = [circle1, circle2, circle3]
import Wave from './Wave'

// One word of the paragraph. It lights up from faded to full white
// when the scroll position reaches its part of the paragraph.
function Word({ word, index, total, progress }: { word: string; index: number; total: number; progress: MotionValue<number> }) {
  const start = index / total
  const end = (index + 1) / total
  const opacity = useTransform(progress, [start, end], [0.2, 1])

  return (
    <motion.span style={{ opacity }} className="mr-[0.3em] inline-block">
      {word}
    </motion.span>
  )
}

export default function NonStopFun() {
  const textRef = useRef<HTMLParagraphElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  // progress: 0 -> 1 while the paragraph moves through the screen
  const { scrollYProgress: progress } = useScroll({
    target: textRef,
    offset: ['start 0.85', 'end 0.55'],
  })

  // The three round photos move at different speeds (parallax)
  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const y1 = useTransform(sectionProgress, [0, 1], [80, -120])
  const y2 = useTransform(sectionProgress, [0, 1], [-40, 120])
  const y3 = useTransform(sectionProgress, [0, 1], [120, -60])
  const circleStyles = [
    { y: y1, className: 'left-[3%] top-[8%] w-24 sm:w-40' },
    { y: y2, className: 'right-[4%] top-[30%] w-28 sm:w-48' },
    { y: y3, className: 'bottom-[6%] left-[10%] w-20 sm:w-36' },
  ]

  const words = nonStopFun.text.split(' ')

  return (
    <section ref={sectionRef} className="relative overflow-x-clip bg-ink px-5 py-32 text-white">
      <Wave color="text-ink" />

      {circleStyles.map((c, i) => (
        <motion.img
          key={i}
          src={circleImages[i]}
          alt=""
          style={{ y: c.y }}
          className={`absolute rounded-full ${c.className}`}
        />
      ))}

      <div className="relative mx-auto max-w-4xl text-center">
        <h2 className="font-display text-5xl font-bold text-sun sm:text-7xl">{nonStopFun.title}</h2>
        <p ref={textRef} className="mt-12 font-display text-2xl font-medium leading-snug sm:text-4xl">
          {words.map((word, i) => (
            <Word key={i} word={word} index={i} total={words.length} progress={progress} />
          ))}
        </p>
      </div>
    </section>
  )
}
```

**Add to `App.tsx`:**

```tsx
import NonStopFun from './components/NonStopFun'
// ... inside <main>
<NonStopFun />
```


---

## Step 20 — Events / Our Branches

**Animation:** cards rise and flip up (`rotateX`) with a springy bounce, one after the other. On hover they lift and tilt. "Coming Soon" branches have a dashed border.

Create / replace **`src/components/Branches.tsx`** and paste:

```tsx
import { motion } from 'motion/react'
import { branches, events } from '../data/content'
import WordReveal from './WordReveal'
import { ArrowIcon } from './Icons'

const colors = ['bg-sun', 'bg-sky text-white', 'bg-white', 'bg-white']

export default function Branches() {
  return (
    <section className="px-5 py-28">
      <div className="mx-auto max-w-6xl text-center">
        {/* Big main heading */}
        <WordReveal text={events.title} className="font-display text-6xl font-bold sm:text-8xl" />
        <p className="mt-6 font-display text-xl font-semibold text-sky sm:text-3xl">{events.subtitle}</p>
      </div>

      <div className="mx-auto mt-14 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {branches.map((branch, i) => (
          <motion.article
            key={branch.name}
            className={`flex min-h-72 flex-col justify-between rounded-[2rem] p-7 shadow-xl shadow-sky/20 ${colors[i]} ${
              branch.comingSoon ? 'border-4 border-dashed border-sky/50' : ''
            }`}
            initial={{ opacity: 0, y: 120, rotateX: -30 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', bounce: 0.35, duration: 1, delay: i * 0.1 }}
            whileHover={{ y: -10, rotate: i % 2 === 0 ? -2 : 2 }}
          >
            <div>
              <h4 className="font-display text-3xl font-bold">{branch.name}</h4>
              <hr className="my-4 border-current opacity-30" />
              {branch.comingSoon ? (
                <p className="font-bold">Coming Soon</p>
              ) : (
                branch.lines?.map((line) => (
                  <p key={line} className="break-words font-medium">
                    {line}
                  </p>
                ))
              )}
            </div>

            {!branch.comingSoon && (
              <a
                href={branch.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white transition-transform hover:scale-105"
              >
                {events.bookLabel}
                <ArrowIcon className="h-4 w-4" />
              </a>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  )
}
```

**Add to `App.tsx`:**

```tsx
import Branches from './components/Branches'
// ... inside <main>
<Branches />
```


---

## Step 21 — Photo gallery (used twice)

One component is used for both galleries. It receives the title and the list of photos from `SuratGallery` / `JodhpurGallery` (created in the next two steps).

**Animations:**
- Photos are split into 3 columns, and each column scrolls at a different speed (**parallax**).
- Clicking a photo opens a lightbox, and the photo **flies** from its place to the center. This is `layoutId` — Motion connects the small and the big image with the same id.
- `Load More` shows 6 more photos each click (Jodhpur only).

Create / replace **`src/components/Gallery.tsx`** and paste:

```tsx
import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { links } from '../data/content'
import WordReveal from './WordReveal'
import { FacebookIcon, InstagramIcon } from './Icons'

type Props = {
  title: string
  shareLabel: string
  photos: string[]
  loadMoreLabel?: string // when given, shows a "Load More" button
}

const COLUMNS = 3
const PAGE_SIZE = 6 // photos shown first, and added on every "Load More"

// Different heights make the grid look natural (like a masonry wall).
const shapes = ['aspect-[4/5]', 'aspect-square', 'aspect-[3/4]']

export default function Gallery({ title, shareLabel, photos, loadMoreLabel }: Props) {
  const [visibleCount, setVisibleCount] = useState(loadMoreLabel ? PAGE_SIZE : photos.length)
  const [selected, setSelected] = useState<number | null>(null) // index of the photo open in the lightbox
  const gridRef = useRef<HTMLDivElement>(null)

  // Each column moves at a different speed while scrolling (parallax).
  const { scrollYProgress } = useScroll({ target: gridRef, offset: ['start end', 'end start'] })
  const y0 = useTransform(scrollYProgress, [0, 1], [70, -70])
  const y1 = useTransform(scrollYProgress, [0, 1], [-30, 30])
  const y2 = useTransform(scrollYProgress, [0, 1], [90, -50])
  const columnY = [y0, y1, y2]

  // Split the photos into 3 columns: photo 0 -> column 0, photo 1 -> column 1 ...
  // (we keep each photo's number, so every photo has its own unique id)
  const shown = photos.slice(0, visibleCount).map((src, index) => ({ src, index }))
  const columns = Array.from({ length: COLUMNS }, (_, col) => shown.filter((photo) => photo.index % COLUMNS === col))

  return (
    <section className="px-5 py-24">
      <div className="mx-auto max-w-6xl text-center">
        <WordReveal text={title} className="font-display text-4xl font-bold sm:text-6xl" />
      </div>

      <div ref={gridRef} className="mx-auto mt-14 grid max-w-6xl grid-cols-3 gap-2 sm:gap-5">
        {columns.map((column, col) => (
          <motion.div key={col} style={{ y: columnY[col] }} className="flex flex-col gap-2 sm:gap-5">
            {column.map(({ src, index }, row) => (
              <motion.button
                key={index}
                onClick={() => setSelected(index)}
                className={`overflow-hidden rounded-2xl bg-white shadow-lg sm:rounded-[2rem] ${shapes[(row + col) % shapes.length]}`}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                aria-label="Open photo"
              >
                {/* layoutId links this image to the big one in the lightbox */}
                <motion.img
                  layoutId={`${title}-${index}`}
                  src={src}
                  alt="The Air Bounce"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </motion.button>
            ))}
          </motion.div>
        ))}
      </div>

      {loadMoreLabel && visibleCount < photos.length && (
        <div className="mt-24 text-center sm:mt-32">
          <motion.button
            onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
            className="rounded-full bg-ink px-8 py-3.5 font-bold text-white"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
          >
            {loadMoreLabel}
          </motion.button>
        </div>
      )}

      <div className="mt-16 flex items-center justify-center gap-4">
        <h3 className="font-display text-xl font-semibold">{shareLabel}</h3>
        <a href={links.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white transition-transform hover:-translate-y-1">
          <FacebookIcon className="h-5 w-5" />
        </a>
        <a href={links.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white transition-transform hover:-translate-y-1">
          <InstagramIcon className="h-5 w-5" />
        </a>
      </div>

      {/* Lightbox: the clicked photo flies to the center of the screen */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            className="fixed inset-0 z-[70] grid cursor-zoom-out place-items-center bg-ink/90 p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.img layoutId={`${title}-${selected}`} src={photos[selected]} alt="The Air Bounce" className="max-h-[85vh] max-w-full rounded-3xl object-contain" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
```


---

## Step 22 — Surat gallery

Imports the 6 Surat photos from `src/assets` and gives them, with the text from `content.ts`, to the `Gallery` component.

Create / replace **`src/components/SuratGallery.tsx`** and paste:

```tsx
import { suratGallery } from '../data/content'
import Gallery from './Gallery'
import photo1 from '../assets/UNR02515.jpg'
import photo2 from '../assets/UNR02129.jpg'
import photo3 from '../assets/UNR02177-rotated.jpg'
import photo4 from '../assets/UNR02462-rotated.jpg'
import photo5 from '../assets/UNR02173-rotated.jpg'
import photo6 from '../assets/UNR02223.jpg'

const photos = [photo1, photo2, photo3, photo4, photo5, photo6]

// Surat gallery: text from content.ts, photos imported from src/assets.
export default function SuratGallery() {
  return <Gallery title={suratGallery.title} shareLabel={suratGallery.shareLabel} photos={photos} />
}
```


---

## Step 23 — Jodhpur gallery

Same idea for the 19 Jodhpur photos. It also turns on the **Load More** button.

Create / replace **`src/components/JodhpurGallery.tsx`** and paste:

```tsx
import { jodhpurGallery } from '../data/content'
import Gallery from './Gallery'
import photo1 from '../assets/DSC09941.jpeg'
import photo2 from '../assets/DSC09940.jpeg'
import photo3 from '../assets/DSC00098.jpeg'
import photo4 from '../assets/IMG_0516.png'
import photo5 from '../assets/IMG_0515.png'
import photo6 from '../assets/IMG_0514.png'
import photo7 from '../assets/IMG_0512.png'
import photo8 from '../assets/IMG_0511.png'
import photo9 from '../assets/IMG_0510.png'
import photo10 from '../assets/DSC09943.jpeg'
import photo11 from '../assets/DSC09952.jpeg'
import photo12 from '../assets/DSC09949.jpeg'
import photo13 from '../assets/DSC09948.jpeg'
import photo14 from '../assets/DSC09946.jpeg'
import photo15 from '../assets/DSC09944.jpeg'
import photo16 from '../assets/DSC09939.jpeg'
import photo17 from '../assets/DSC09938.jpeg'
import photo18 from '../assets/DSC00096.jpeg'
import photo19 from '../assets/IMG_0513.png'

const photos = [
  photo1, photo2, photo3, photo4, photo5, photo6, photo7, photo8, photo9, photo10,
  photo11, photo12, photo13, photo14, photo15, photo16, photo17, photo18, photo19,
]

// Jodhpur gallery: text from content.ts, photos imported from src/assets.
export default function JodhpurGallery() {
  return (
    <Gallery
      title={jodhpurGallery.title}
      shareLabel={jodhpurGallery.shareLabel}
      loadMoreLabel={jodhpurGallery.loadMoreLabel}
      photos={photos}
    />
  )
}
```

**Add to `App.tsx`** (both galleries):

```tsx
import SuratGallery from './components/SuratGallery'
import JodhpurGallery from './components/JodhpurGallery'
// ... inside <main>
<SuratGallery />
<JodhpurGallery />
```


---

## Step 24 — Attractions & Experiences (stacked 3D cards)

The section is `total x 100vh` tall and its inner screen is `sticky`, so the screen stays pinned while you scroll through all four attractions.

**Animations:**
- The photos are a **deck of cards**: waiting cards sit behind the top one (smaller and lower). When it is a card's turn, it flies left, turns in 3D (`rotateY`) and fades out.
- The text on the left swaps with `AnimatePresence`, and the whole panel changes color to match the attraction.
- Dots at the bottom stretch to show which attraction is active.

Create / replace **`src/components/Attractions.tsx`** and paste:

```tsx
import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'motion/react'
import { attractions } from '../data/content'
import obstacle from '../assets/Inflatable-Obstacle-Course.png'
import castle from '../assets/Giant-bouncy-castle.png'
import arena from '../assets/Sports-arena.png'
import slide from '../assets/Giant-Slide2.png'

// Pictures in the SAME order as attractions.items in content.ts
const photos = [obstacle, castle, arena, slide]
import WordReveal from './WordReveal'
import { ArrowIcon } from './Icons'

type Item = (typeof attractions.items)[number]

type PhotoProps = {
  item: Item
  index: number
  total: number
  position: MotionValue<number> // 0 -> total-1 while you scroll through the section
}

// One photo in the "deck of cards". Cards waiting in line sit behind the top
// card (a little smaller and lower). When it is the card's turn, it flies
// to the left, turns in 3D and disappears, so the next card is revealed.
function PhotoCard({ item, index, total, position }: PhotoProps) {
  const isLast = index === total - 1

  // how far this card is "past" its turn: <0 waiting, 0..1 leaving
  const leaving = useTransform(position, (p) => (isLast ? 0 : Math.min(Math.max(p - index, 0), 1)))
  // how many places behind the top card: 0 = top, 1 = next, 2 = after that ...
  const behind = useTransform(position, (p) => Math.min(Math.max(index - p, 0), 3))

  const x = useTransform(leaving, (v) => `${-v * 120}%`)
  const rotate = useTransform(leaving, (v) => -v * 16)
  const rotateY = useTransform(leaving, (v) => v * 40)
  const opacity = useTransform(leaving, [0, 0.85, 1], [1, 1, 0])
  const y = useTransform(behind, (v) => v * 22)
  const scale = useTransform(behind, (v) => 1 - v * 0.07)

  return (
    <motion.div
      className="absolute inset-0 overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-2xl"
      style={{ x, y, scale, rotate, rotateY, opacity, zIndex: total - index }}
    >
      <img src={photos[index]} alt={item.title} loading="lazy" className="h-full w-full object-cover" />
    </motion.div>
  )
}

export default function Attractions() {
  const sectionRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const total = attractions.items.length

  // Section is (total x screen height) tall; the pinned screen stays in place.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const position = useTransform(scrollYProgress, (p) => p * (total - 1))

  // The text on the left changes when a card is half way gone.
  useMotionValueEvent(position, 'change', (p) => setActive(Math.round(p)))

  const item = attractions.items[active]
  const darkText = item.color === 'bg-sun'

  return (
    <section ref={sectionRef} className="relative px-3 sm:px-6" style={{ height: `${total * 100}vh` }}>
      {/* Pinned screen */}
      <motion.div
        className={`sticky top-4 flex h-[calc(100vh-2rem)] flex-col overflow-hidden rounded-[2.5rem] px-5 pb-8 pt-24 sm:px-12 ${
          darkText ? 'text-ink' : 'text-white'
        }`}
        animate={{ backgroundColor: item.hex }}
        transition={{ duration: 0.6 }}
      >
        <WordReveal
          text={attractions.title}
          className="font-display text-3xl font-bold sm:text-5xl lg:text-6xl"
        />

        <div className="mt-4 grid min-h-0 flex-1 items-center gap-6 md:grid-cols-2 md:gap-12">
          {/* Left: text of the active attraction */}
          <div className="order-2 md:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.35 }}
              >
                <h3 className="font-display text-2xl font-bold leading-tight sm:text-4xl lg:text-5xl">{item.title}</h3>
                <p className="mt-3 text-sm font-medium leading-relaxed sm:mt-5 sm:text-lg">{item.text}</p>
              </motion.div>
            </AnimatePresence>

            {/* Progress dots: the active one stretches */}
            <div className="mt-6 flex items-center gap-2">
              {attractions.items.map((it, i) => (
                <motion.span
                  key={it.title}
                  className="h-2.5 rounded-full bg-current"
                  animate={{ width: i === active ? 48 : 10, opacity: i === active ? 1 : 0.4 }}
                />
              ))}
              <span className="ml-3 grid h-10 w-10 place-items-center rounded-full bg-ink text-white">
                <ArrowIcon className="h-4 w-4" />
              </span>
            </div>
          </div>

          {/* Right: deck of photo cards */}
          <div className="order-1 md:order-2" style={{ perspective: 1400 }}>
            <div className="relative mx-auto aspect-[4/3] max-h-[42vh] w-full max-w-xl md:max-h-[55vh]">
              {attractions.items.map((it, i) => (
                <PhotoCard key={it.title} item={it} index={i} total={total} position={position} />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
```

**Add to `App.tsx`:**

```tsx
import Attractions from './components/Attractions'
// ... inside <main>
<Attractions />
```


---

## Step 25 — Tickets

A big **golden ticket** with a tear-off stub.

**Animations:**
- 3D: the ticket lies back and **flips up to face you** while you scroll (`rotateX` + `perspective`).
- A white shine sweeps across the ticket every few seconds.
- A circular text stamp spins around the badge (SVG `textPath`).
- Confetti falls forever behind it, and the cartoon kid floats.

Create / replace **`src/components/Tickets.tsx`** and paste:

```tsx
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { links, tickets } from '../data/content'
import cartoon from '../assets/cartoom0.png'
import badge from '../assets/Adobe-Express-file-2.png'
import WordReveal from './WordReveal'
import Wave from './Wave'
import { ArrowIcon } from './Icons'

// Falling confetti pieces (fixed values, so nothing random happens on render).
const confetti = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  size: 8 + (i % 4) * 5,
  color: ['bg-sun', 'bg-coral', 'bg-mint', 'bg-sky', 'bg-white'][i % 5],
  duration: 6 + (i % 5),
  delay: (i % 7) * 0.8,
  round: i % 3 === 0,
}))

// Text that runs around a circle (used as a spinning stamp).
const stampText = `${tickets.title} • ${tickets.title} • `

export default function Tickets() {
  const sectionRef = useRef<HTMLElement>(null)

  // 3D: the ticket starts lying back and flips up to face you while scrolling.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'center center'] })
  const rotateX = useTransform(scrollYProgress, [0, 1], [70, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1])
  const y = useTransform(scrollYProgress, [0, 1], [120, 0])

  return (
    <section ref={sectionRef} className="relative overflow-x-clip bg-ink px-5 py-32 text-ink">
      <Wave color="text-ink" />

      {/* Glow behind the ticket */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky/40 blur-3xl" />

      {/* Confetti */}
      {confetti.map((c, i) => (
        <motion.span
          key={i}
          className={`absolute top-0 ${c.color} ${c.round ? 'rounded-full' : 'rounded-sm'}`}
          style={{ left: c.left, width: c.size, height: c.size }}
          animate={{ y: ['-5vh', '110vh'], rotate: [0, 360] }}
          transition={{ duration: c.duration, delay: c.delay, repeat: Infinity, ease: 'linear' }}
        />
      ))}

      <div className="relative mx-auto max-w-5xl" style={{ perspective: 1400 }}>
        <motion.div style={{ rotateX, scale, y, transformOrigin: 'center bottom' }}>
          {/* Floating cartoon kid */}
          <motion.img
            src={cartoon}
            alt=""
            className="absolute -bottom-10 -left-6 z-20 w-28 sm:-left-16 sm:w-44"
            animate={{ y: [0, -22, 0], rotate: [-5, 5, -5] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* THE TICKET */}
          <div className="relative flex flex-col overflow-hidden rounded-[2.5rem] bg-sun shadow-2xl shadow-black/40 md:flex-row">
            {/* Shine that sweeps across every few seconds */}
            <motion.div
              className="pointer-events-none absolute inset-y-0 z-10 w-1/4 -skew-x-12 bg-white/30"
              animate={{ left: ['-30%', '130%'] }}
              transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 3.5, ease: 'easeInOut' }}
            />

            {/* Main part */}
            <div className="flex-1 p-8 sm:p-14">
              <p className="inline-block rounded-full bg-ink px-5 py-1.5 text-sm font-bold text-white">{tickets.label}</p>
              <WordReveal text={tickets.title} className="mt-5 font-display text-3xl font-bold leading-tight sm:text-5xl" />
              <p className="mt-5 text-lg font-bold">{tickets.subtitle}</p>
              <p className="mt-2 max-w-md font-medium">{tickets.text}</p>
            </div>

            {/* Dashed tear line with the two round cut-outs */}
            <div className="relative hidden w-0 border-l-4 border-dashed border-ink/30 md:block">
              <span className="absolute -left-6 -top-6 h-12 w-12 rounded-full bg-ink" />
              <span className="absolute -bottom-6 -left-6 h-12 w-12 rounded-full bg-ink" />
            </div>
            <div className="relative h-0 border-t-4 border-dashed border-ink/30 md:hidden">
              <span className="absolute -left-6 -top-6 h-12 w-12 rounded-full bg-ink" />
              <span className="absolute -right-6 -top-6 h-12 w-12 rounded-full bg-ink" />
            </div>

            {/* Stub (the part you tear off) */}
            <div className="relative grid place-items-center gap-6 bg-white p-8 sm:p-10 md:w-80">
              {/* Spinning stamp with the badge inside */}
              <div className="relative h-44 w-44">
                <motion.svg
                  viewBox="0 0 200 200"
                  className="absolute inset-0 h-full w-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 18, ease: 'linear', repeat: Infinity }}
                  aria-hidden="true"
                >
                  <defs>
                    <path id="stampCircle" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
                  </defs>
                  <text className="fill-coral font-display text-[15px] font-semibold">
                    <textPath href="#stampCircle">{stampText}</textPath>
                  </text>
                </motion.svg>
                <motion.img
                  src={badge}
                  alt=""
                  className="absolute inset-0 m-auto w-24"
                  animate={{ scale: [1, 1.12, 1] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>

              <motion.a
                href={links.bookingSurat}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-coral px-8 py-4 font-bold text-white"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
              >
                {tickets.bookLabel}
                <ArrowIcon className="h-5 w-5" />
              </motion.a>

              {/* Decorative barcode */}
              <div className="flex h-10 items-end gap-[3px]" aria-hidden="true">
                {[3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 3, 1, 2, 4, 1, 3].map((w, i) => (
                  <span key={i} className="h-full bg-ink" style={{ width: w * 1.5 }} />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
```

**Add to `App.tsx`:**

```tsx
import Tickets from './components/Tickets'
// ... inside <main>
<Tickets />
```


---

## Step 26 — About Us

**Animation:** the photo frame slowly morphs its `borderRadius` (blob effect) and the text lifts in.

Create / replace **`src/components/About.tsx`** and paste:

```tsx
import { motion } from 'motion/react'
import { about } from '../data/content'
import aboutPhoto from '../assets/WhatsApp-Image-2025-12-24-at-11.03.17-PM.jpeg'
import WordReveal from './WordReveal'
import Reveal from './Reveal'
import { ArrowIcon } from './Icons'

export default function About() {
  return (
    <section id="about" className="px-5 py-28">
      <WordReveal text={about.title} className="text-center font-display text-5xl font-bold sm:text-7xl" />

      <div className="mx-auto mt-14 grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* Photo inside a soft blob shape that slowly wobbles */}
        <motion.div
          className="overflow-hidden border-8 border-white shadow-2xl"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          animate={{ borderRadius: ['42% 58% 60% 40% / 50% 40% 60% 50%', '60% 40% 40% 60% / 40% 60% 40% 60%', '42% 58% 60% 40% / 50% 40% 60% 50%'] }}
          transition={{ borderRadius: { duration: 9, repeat: Infinity, ease: 'easeInOut' }, duration: 0.8 }}
        >
          <img src={aboutPhoto} alt="Air Bounce" className="aspect-square w-full object-cover" />
        </motion.div>

        <Reveal>
          <h3 className="font-display text-3xl font-bold sm:text-4xl">{about.heading}</h3>
          {about.intro.map((text) => (
            <p key={text} className="mt-5 text-lg font-medium leading-relaxed">
              {text}
            </p>
          ))}
        </Reveal>
      </div>

      <div className="mx-auto mt-20 max-w-4xl text-center">
        <p className="mx-auto max-w-3xl text-lg font-medium leading-relaxed">{about.outro}</p>
        <motion.a
          href="#contact"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-coral px-8 py-4 font-bold text-white"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
        >
          {about.contactLabel}
          <ArrowIcon className="h-5 w-5" />
        </motion.a>
      </div>
    </section>
  )
}
```

**Add to `App.tsx`:**

```tsx
import About from './components/About'
// ... inside <main>
<About />
```


---

## Step 27 — FAQs

**Animation:** the answer opens with `height: 0 → 'auto'` inside `AnimatePresence`, and the + button rotates into an ×. The title stays sticky on desktop.

Create / replace **`src/components/Faq.tsx`** and paste:

```tsx
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { faqs } from '../data/content'
import WordReveal from './WordReveal'

export default function Faq() {
  // Index of the open question (null = all closed). Only one is open at a time.
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faqs" className="px-5 py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.6fr]">
        {/* Title stays on screen while the questions scroll */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <WordReveal text={faqs.title} className="font-display text-5xl font-bold sm:text-6xl" />
          <motion.div
            className="mt-8 h-3 w-32 rounded-full bg-coral"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            style={{ originX: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
        </div>

        <div className="space-y-3">
          {faqs.items.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <motion.div
                key={item.q}
                className="overflow-hidden rounded-3xl bg-white shadow-lg shadow-sky/10"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left font-display text-lg font-semibold sm:text-xl"
                  aria-expanded={isOpen}
                >
                  {item.q}
                  {/* Plus sign that turns into an X when open */}
                  <motion.span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sun text-2xl leading-none"
                    animate={{ rotate: isOpen ? 45 : 0, backgroundColor: isOpen ? '#ff5d5d' : '#ffc83d' }}
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="space-y-3 px-5 pb-6 font-medium leading-relaxed">
                        {item.a.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                        {item.bullets && (
                          <ul className="space-y-3">
                            {item.bullets.map((bullet) => (
                              <li key={bullet.title} className="rounded-2xl bg-sky-soft p-4">
                                <strong>{bullet.title}</strong> {bullet.text}
                              </li>
                            ))}
                          </ul>
                        )}
                        {item.after && <p>{item.after}</p>}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
```

**Add to `App.tsx`:**

```tsx
import Faq from './components/Faq'
// ... inside <main>
<Faq />
```


---

## Step 28 — Contact Us

The form has the same fields as the original. At the moment it only logs the data to the browser console — look for the `TODO` comment and connect it to your email/backend service.

Create / replace **`src/components/Contact.tsx`** and paste:

```tsx
import type { FormEvent } from 'react'
import { motion } from 'motion/react'
import { contact, footer } from '../data/content'
import WordReveal from './WordReveal'

// Shared look for every input so the code below stays short.
const inputClass =
  'mt-2 w-full rounded-2xl border-2 border-transparent bg-white px-4 py-3 font-medium outline-none transition-colors focus:border-sky'

export default function Contact() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // TODO: send the form data to your backend / email service here.
    const data = Object.fromEntries(new FormData(event.currentTarget))
    console.log('Contact form:', data)
  }

  return (
    <section id="contact" className="px-5 py-28">
      <WordReveal text={contact.title} className="text-center font-display text-5xl font-bold sm:text-7xl" />
      <h3 className="mt-4 text-center font-display text-2xl font-semibold text-sky">{contact.subtitle}</h3>

      <div className="mx-auto mt-14 grid max-w-6xl gap-10 lg:grid-cols-[1.5fr_1fr]">
        <motion.form
          onSubmit={handleSubmit}
          className="grid gap-5 rounded-[2.5rem] bg-sun/40 p-6 sm:grid-cols-2 sm:p-10"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {contact.fields.map((field) => (
            <label key={field.name} className="block text-sm font-bold">
              {field.label}
              <input name={field.name} type={field.type} required={field.required} className={inputClass} />
            </label>
          ))}

          <label className="block text-sm font-bold sm:col-span-2">
            {contact.messageLabel}
            <textarea name="message" rows={4} className={inputClass} />
          </label>

          <label className="block text-sm font-bold sm:col-span-2">
            {contact.addressLabel}
            <input name="address" type="text" className={inputClass} />
          </label>

          <motion.button
            type="submit"
            className="rounded-full bg-coral px-8 py-4 font-bold text-white sm:col-span-2"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
          >
            {contact.submitLabel}
          </motion.button>
        </motion.form>

        <div>
          <h3 className="font-display text-3xl font-bold">{contact.reachTitle}</h3>
          <div className="mt-6 space-y-5">
            {footer.addresses.map((a, i) => (
              <motion.div
                key={a.city}
                className="rounded-[2rem] bg-white p-6 shadow-xl shadow-sky/20"
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
              >
                <h4 className="font-display text-2xl font-semibold">{a.city}</h4>
                <div className="mt-3 space-y-1 font-medium">
                  <a href={a.mapUrl} target="_blank" rel="noreferrer" className="block hover:text-sky">
                    {a.place}
                  </a>
                  <a href={`mailto:${a.email}`} className="block hover:text-sky">
                    {a.email}
                  </a>
                  <a href={a.phoneHref} className="block hover:text-sky">
                    {a.phone}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
```

**Add to `App.tsx`:**

```tsx
import Contact from './components/Contact'
// ... inside <main>
<Contact />
```


---

## Step 29 — Footer

Contact details, links, both branch addresses and the full Cancellation & Refund Policy. Everything here is **plain text on purpose — nothing in the footer is clickable**.

> If the footer logo is hard to see on the dark background, replace `images.footerLogo` with `images.logo` in `content.ts` (or the other way around).

Create / replace **`src/components/Footer.tsx`** and paste:

```tsx
import { footer } from '../data/content'
import footerLogo from '../assets/Footer-log.svg'
import Wave from './Wave'
import { FacebookIcon, InstagramIcon, YoutubeIcon } from './Icons'

// Everything in the footer is plain text on purpose (nothing is clickable).
const socials = [YoutubeIcon, FacebookIcon, InstagramIcon]

export default function Footer() {
  return (
    <footer className="relative mt-24 bg-ink px-5 pb-10 pt-20 text-white">
      <Wave color="text-ink" />

      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-4">
        {/* Logo + contact + social icons */}
        <div>
          <img src={footerLogo} alt="Air Bounce" className="h-14 w-auto" />
          <p className="mt-6 font-bold">{footer.phone}</p>
          <p className="mt-1 font-medium">{footer.email}</p>
          <div className="mt-6 flex gap-3">
            {socials.map((Icon, i) => (
              <span key={i} className="grid h-11 w-11 place-items-center rounded-full bg-white/10">
                <Icon className="h-5 w-5" />
              </span>
            ))}
          </div>
        </div>

        {/* Event updates */}
        <div>
          <h3 className="font-display text-2xl font-semibold text-sun">{footer.updatesTitle}</h3>
        </div>

        {/* Links (plain text) */}
        <div>
          <h3 className="font-display text-2xl font-semibold text-sun">{footer.linksTitle}</h3>
          <ul className="mt-5 space-y-2 font-medium">
            {footer.links.map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul>
        </div>

        {/* Branch addresses */}
        <div className="space-y-6">
          {footer.addresses.map((a) => (
            <div key={a.city}>
              <p className="font-bold">{a.city}</p>
              <p>{a.place}</p>
              <p>{a.email}</p>
              <p>{a.phone}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Policy */}
      <div id="policy" className="mx-auto mt-16 max-w-6xl border-t border-white/15 pt-10">
        <h3 className="font-display text-xl font-semibold text-sun">{footer.policyTitle}</h3>
        <div className="mt-5 grid gap-6 text-sm leading-relaxed text-white/80 md:grid-cols-2">
          {footer.policy.map((item) => (
            <div key={item.title}>
              <p className="font-bold text-white">{item.title}</p>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-white/15 pt-6 text-sm text-white/70 sm:flex-row">
        <p>{footer.copyright}</p>
        <p>
          {footer.developedBy} <span className="font-bold text-white">{footer.developerName}</span>
        </p>
      </div>
    </footer>
  )
}
```

**Add to `App.tsx`:**

```tsx
import Footer from './components/Footer'
// ... in the BOTTOM area
<Footer />
```


---

## Step 30 — Final `App.tsx` (check yours matches)

If anything looks wrong, replace your whole `src/App.tsx` with this:

```tsx
import { MotionConfig } from 'motion/react'
import AnnouncementBar from './components/AnnouncementBar'
import Header from './components/Header'
import Hero from './components/Hero'
import Reviews from './components/Reviews'
import NonStopFun from './components/NonStopFun'
import Branches from './components/Branches'
import SuratGallery from './components/SuratGallery'
import JodhpurGallery from './components/JodhpurGallery'
import Attractions from './components/Attractions'
import Tickets from './components/Tickets'
import About from './components/About'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    // reducedMotion="user": people who turned off animations in their
    // system settings get a calmer site automatically.
    <MotionConfig reducedMotion="user">
      <AnnouncementBar />
      <Header />

      <main>
        <Hero />
        <Reviews />
        <NonStopFun />
        <Branches />
        <SuratGallery />
        <JodhpurGallery />
        <Attractions />
        <Tickets />
        <About />
        <Faq />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  )
}
```


---

## Step 31 — Run and build

```bash
npm run dev       # development, opens http://localhost:5173
npm run build     # type-check + production build into /dist
npm run preview   # test the production build locally
```

---

## Animation cheat sheet (the Motion features used)

| Feature | What it does | Used in |
|---------|--------------|---------|
| `animate` + `repeat: Infinity` | Endless loops | Offer bar, hero strip, wave edge, stamp, confetti |
| `initial` + `whileInView` | Play once when scrolled into view | Almost every section |
| `type: 'spring', bounce` | Bouncy movement | Hero words, branch cards, chips |
| `useScroll` + `useTransform` | Link an animation to scroll position | Hero video, word fill, gallery parallax, attraction deck, ticket flip |
| `AnimatePresence` | Animate things that appear/disappear | Mobile menu, lightbox, FAQ answers, attraction text |
| `layoutId` | Shared element "fly" between two places | Gallery lightbox |
| `whileHover` / `whileTap` | Reaction to mouse/finger on an element | Buttons and cards |
| CSS 3D (`perspective`, `preserve-3d`) | Real 3D without a 3D library | Ticket flip, attraction deck |

There is **no cursor-following animation** anywhere. Hover effects only react to the element being hovered.

## Common changes

- **Change colors:** edit the 5 hex values in `src/index.css`.
- **Change any text:** edit `src/data/content.ts`. **Change a picture:** replace the file in `src/assets` (same name).
- **Make animations calmer:** raise `duration` or lower `bounce` values in the component.
- **Remove a section:** delete its tag from `App.tsx`.
- **Add 3D elsewhere:** reuse the idea from `Tickets.tsx` (parent `perspective`, child `rotateX` driven by scroll).

## Good to know

- All pictures and the video come from `src/assets`. Large videos make the build bigger — compress the mp4 if the site loads slowly.
- Mobile phones: the gallery keeps 3 small columns, the reviews scroll sideways, and the menu becomes full-screen.
- Accessibility: `MotionConfig reducedMotion="user"` lowers movement automatically for people who ask their device for fewer animations.
