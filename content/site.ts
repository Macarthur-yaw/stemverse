/**
 * Site-wide details: name, contact, navigation, footer and shared blocks.
 * Page copy lives in the other files in this folder (one per page).
 *
 * Content rules (from the owner's brief):
 * - Lead with what StemVerse teaches and how families and schools can learn with us.
 *   The pilot is an optional step for schools, never a programme of its own, and
 *   never give it a length ("6 weeks" etc.).
 * - Never name or count past pilot projects; don't invent example projects.
 * - Audience: learners aged 6 to 17, from primary through JHS and SHS. Ages and
 *   school levels can both be used.
 * - Every course is practical: learners build, code and test things themselves.
 * - No instructor or staff numbers. Say "trained StemVerse instructors".
 * - StemVerse works with schools across Ghana. Never call it new, and never state how many
 *   years it has been running or the year it started.
 * - No invented statistics, testimonials, school names, logos or awards.
 * - No prices yet: "Contact us for a quote".
 */

export const site = {
  name: "StemVerse",
  /** The live domain. Used for canonical links, the sitemap, robots.txt and social previews. */
  url: "https://www.stemversegh.com",
  title: "StemVerse | Practical coding, robotics and AI for young people in Ghana",
  description:
    "StemVerse teaches coding, robotics, AI, data science, maths and cybersecurity to learners aged 6 to 17 across Ghana, through live weekend classes online, programmes in schools and a summer school.",
  tagline: "Young people in Ghana don't just learn technology. They build it.",
  area: "Schools and families across Ghana",
  ages: "6 to 17",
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
  { id: "weekend", label: "Weekend classes (online)" },
  { id: "school", label: "A programme for my school" },
  { id: "summer", label: "Summer school" },
  { id: "kits", label: "Kits & hardware" },
  { id: "other", label: "Something else" },
] as const;

export type InterestId = (typeof interests)[number]["id"];

export const contactHref = (interest?: InterestId) => (interest ? `/contact?interest=${interest}` : "/contact");

export type NavLink = { label: string; href: string; description?: string };
export type NavItem = NavLink | { label: string; children: NavLink[] };

export const programmeLinks: NavLink[] = [
  { label: "Weekend Classes", href: "/weekend-classes", description: "Live online classes for ages 6 to 17" },
  { label: "For Schools", href: "/schools", description: "STEM in your school, from primary to SHS" },
  { label: "Summer School", href: "/summer-school", description: "In person and online over the long vacation" },
];

export const nav: NavItem[] = [
  { label: "What We Teach", href: "/what-we-teach" },
  { label: "Programmes", children: programmeLinks },
  { label: "Kits", href: "/kits" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const headerCta = { label: "Get started", href: "/contact" };

export const footer = {
  headlineStart: "Learn by doing,",
  headlineHighlight: "with StemVerse",
  description: "Practical coding, robotics, AI and more for young people across Ghana.",
  columns: [
    {
      title: "Programmes",
      links: [...programmeLinks.map(({ label, href }) => ({ label, href })), { label: "Kits & Hardware", href: "/kits" }],
    },
    {
      title: "Explore",
      links: [
        { label: "What We Teach", href: "/what-we-teach" },
        { label: "About", href: "/about" },
        { label: "FAQ", href: "/faq" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ],
  copyright: `© ${new Date().getFullYear()} StemVerse. All rights reserved.`,
};

/** Call-to-action banner shown above the footer on every page. */
export const ctaBanner = {
  title: "Let's get your learners making.",
  text: "Enrol your child in a weekend class, or talk to us about bringing StemVerse to your school.",
  primary: { label: "Enrol your child", href: contactHref("weekend") },
  secondary: { label: "Bring us to your school", href: contactHref("school") },
};

/** Child-safety commitments (Home and About). OPEN: owner to confirm. */
export const safety = {
  eyebrow: "Child safety",
  title: "Safe, supervised learning",
  points: [
    "School lessons take place at agreed times, in an open classroom.",
    "Online classes are run by trained StemVerse instructors in a supervised virtual classroom.",
    "Learners work with low-voltage, plug-together parts.",
    "We never share learners' photos or details without written consent from parents and the school.",
  ],
};

/**
 * Impact and testimonials. Only fill these with REAL figures and quotes.
 * A stat with `value: null` is hidden; the testimonials section is hidden while the list is empty.
 */
export const impact = {
  eyebrow: "Our impact",
  title: "Hands-on STEM across Ghana",
  stats: [
    { value: null as number | null, suffix: "+", label: "Learners taught" },
    { value: null as number | null, suffix: "+", label: "Partner schools" },
    { value: null as number | null, suffix: "", label: "Regions reached" },
  ],
};

export const testimonials = {
  eyebrow: "Kind words",
  title: "From parents and schools",
  /** Example shape: { quote: "...", name: "Name", role: "Parent" } */
  items: [] as { quote: string; name: string; role: string }[],
};
