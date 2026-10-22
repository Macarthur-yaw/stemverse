/**
 * Site-wide details: name, contact, navigation, footer and shared blocks.
 * Page copy lives in the other files in this folder (one per page).
 *
 * Content rules (from the owner's brief):
 * - Never name or count the pilot projects; don't invent example projects.
 * - No class/level labels ("Class 6", "JHS"...). Use ages.
 * - No instructor or staff numbers. Say "trained StemVerse instructors".
 * - StemVerse has run for 2 years (since 2024) and works with schools across Ghana. Never call it new.
 * - No invented statistics, testimonials, school names, logos or awards.
 * - No prices yet: "Contact us for a quote" or "Free for partner schools" (pilot only).
 */

export const site = {
  name: "StemVerse",
  /** OPEN: replace with the real domain once one is bought. */
  url: "https://stemverse.netlify.app",
  title: "StemVerse | Hands-on STEM and robotics for schools across Ghana",
  description:
    "StemVerse brings practical robotics, coding and electronics to schools across Ghana: in-school lessons, clubs and holiday camps, kits and hardware, one-on-one coaching and a free 6-week pilot for partner schools.",
  tagline: "Pupils don't just learn about technology. They build it.",
  since: 2024,
  area: "Schools across Ghana",
  /** OPEN: default age ranges from the brief. */
  ages: { company: "learners aged 8 to 15", pilot: "pupils aged 10 to 12" },
};

export const contact = {
  email: "stemversegh@gmail.com",
  phoneDisplay: "+233 59 929 3572",
  phoneHref: "tel:+233599293572",
  /** OPEN: number assumed to be on WhatsApp. */
  whatsappNumber: "233599293572",
  whatsappMessage: "Hello StemVerse, I'd like to know more.",
  tiktokHandle: "@stemversegh",
  tiktokUrl: "https://www.tiktok.com/@stemversegh",
};

/** Values for the contact form's "I'm interested in" field; `?interest=<id>` pre-selects one. */
export const interests = [
  { id: "pilot", label: "Free pilot" },
  { id: "training", label: "Student training" },
  { id: "kits", label: "Kits & hardware" },
  { id: "one-on-one", label: "One-on-one" },
  { id: "other", label: "Something else" },
] as const;

export type InterestId = (typeof interests)[number]["id"];

export const contactHref = (interest?: InterestId) => (interest ? `/contact?interest=${interest}` : "/contact");

export type NavLink = { label: string; href: string; description?: string };
export type NavItem = NavLink | { label: string; children: NavLink[] };

export const nav: NavItem[] = [
  { label: "For Schools", href: "/schools" },
  {
    label: "Programmes",
    children: [
      { label: "Student Training", href: "/student-training", description: "Lessons, clubs and holiday camps" },
      { label: "Free Pilot", href: "/pilot", description: "6 weeks free for partner schools" },
      { label: "One-on-One", href: "/one-on-one", description: "Personal coaching and support" },
    ],
  },
  { label: "Kits & Hardware", href: "/kits" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const pilotCta = { label: "Book a free pilot", href: contactHref("pilot") };

export const footer = {
  description: "Hands-on STEM, robotics, coding and electronics for schools, pupils and parents across Ghana.",
  services: [
    { label: "For Schools", href: "/schools" },
    { label: "Student Training", href: "/student-training" },
    { label: "Free Pilot", href: "/pilot" },
    { label: "Kits & Hardware", href: "/kits" },
    { label: "One-on-One", href: "/one-on-one" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],
  serving: "Serving schools across Ghana since 2024",
  copyright: "© 2026 StemVerse",
};

/** Closing banner shown at the bottom of every page. */
export const closingBanner = {
  title: "Bring hands-on STEM to your school.",
  text: "The pilot is free for partner schools.",
};

/** Child-safety commitments (Home and About). OPEN: owner to confirm. */
export const safety = {
  eyebrow: "Child safety",
  title: "Your pupils' safety comes first",
  points: [
    "Lessons take place at school during agreed times, in an open classroom.",
    "Pupils work with low-voltage, plug-together parts.",
    "We never share pupils' photos or details without written consent from the school and parents.",
  ],
};

/**
 * Impact and testimonials. Only fill these with REAL figures and quotes.
 * A stat with `value: null` is hidden; the testimonials section is hidden while the list is empty.
 */
export const impact = {
  eyebrow: "Our impact",
  title: "Two years of hands-on STEM",
  stats: [
    { value: 2 as number | null, suffix: " years", label: "Running STEM programmes for schools" },
    { value: null as number | null, suffix: "+", label: "Schools served" },
    { value: null as number | null, suffix: "+", label: "Pupils taught" },
    { value: null as number | null, suffix: "", label: "Regions reached" },
  ],
};

export const testimonials = {
  eyebrow: "What schools and parents say",
  title: "In their words",
  /** Example shape: { quote: "...", name: "Name", role: "Head teacher, School name" } */
  items: [] as { quote: string; name: string; role: string }[],
};
