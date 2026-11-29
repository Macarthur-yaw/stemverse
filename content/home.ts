import { contactHref } from "./site";

export const home = {
  seo: {
    title: "StemVerse | Practical coding, robotics and AI for young people in Ghana",
    description:
      "StemVerse teaches coding, robotics, AI, data science, maths and cybersecurity to learners aged 6 to 17 across Ghana: live weekend classes online, programmes in schools and a summer school.",
  },
  hero: {
    /** Headline. `titleAccent` is the one word shown in red. */
    title: "Code it. Wire it. Make it work.",
    titleBefore: "Code it. Wire it. Make it ",
    titleAccent: "work",
    titleAfter: ".",
    lede: "We help young people go from using technology to creating it, one hands-on project at a time.",
    /**
     * Free Pexels photo (see public/images/CREDITS.md). Replace with a StemVerse photo
     * (WebP, about 2000 × 1300) when you have one. Set to null for the dark pattern background.
     */
    image: "/images/photo-hero.webp" as string | null,
    imageAlt: "A girl and a boy building a robot together while an instructor watches, at a robotics workshop in Accra",
    ctas: [
      { label: "Find a programme", href: "#programmes" },
      { label: "See what we teach", href: "/what-we-teach" },
    ],
  },
  /**
   * Metrics band under the hero. Use TRUE figures only.
   *
   * PLACEHOLDERS: the values below marked `sample: true` are made-up numbers for
   * previewing the design. They show in local preview (`npm run dev`) but are
   * hidden on the live site (no label marks them, so remember to replace them). Replace each value with the real count and delete
   * `sample: true` to make it appear on the live site.
   */
  metrics: [
    { value: 500 as number | string | null, suffix: "+", label: "Students trained", sample: true },
    { value: 10 as number | string | null, suffix: "+", label: "Partner schools", sample: true },
    { value: 5 as number | string | null, suffix: "+", label: "Active STEM programmes", sample: true },
  ] as { value: number | string | null; suffix: string; label: string; sample?: boolean }[],
  subjects: {
    eyebrow: "What we teach",
    title: "Six subjects, all hands-on",
    intro: "Learners write the code, wire the circuits and test their ideas, from primary through JHS and SHS.",
    cta: { label: "See all subjects", href: "/what-we-teach" },
  },
  programmes: {
    eyebrow: "Programmes",
    title: "Pick how your child learns",
    intro: "Whether your child learns from home, at school or over the holidays, every programme is practical.",
    items: [
      {
        kicker: "Online",
        title: "Weekend classes",
        text: "Live online classes every weekend, grouped by age. Learners join from anywhere in Ghana and build something in every class. Private one-on-one sessions are available too.",
        href: "/weekend-classes",
        cta: "Explore weekend classes",
        secondary: { label: "Enrol", href: contactHref("weekend") },
        image: "/images/photo-weekend.webp",
        imageAlt: "Two boys in school uniform learning together on a laptop",
      },
      {
        kicker: "In school",
        title: "For schools",
        text: "Practical STEM lessons in the school day, hands-on ICT, school clubs and teacher training, for primary, JHS and SHS schools.",
        href: "/schools",
        cta: "How we work with schools",
        secondary: { label: "Book a consultation", href: contactHref("school") },
        image: "/images/photo-schools.webp",
        imageAlt: "A teacher helping pupils with their work in a Ghanaian classroom",
      },
      {
        kicker: "Holidays",
        title: "Summer school",
        text: "Weeks of building, coding and creating over the long vacation, in person or live online, ending with a showcase for families.",
        href: "/summer-school",
        cta: "Explore summer school",
        secondary: { label: "Register interest", href: contactHref("summer") },
        image: "/images/photo-summer.webp",
        imageAlt: "Two students building robots at a workshop table in Accra",
      },
    ],
  },
  ages: {
    eyebrow: "Weekend classes",
    title: "Grouped by age, so every class fits",
    intro: "Projects grow with your child, from first blocks of code to real-world builds.",
    cta: { label: "Explore weekend classes", href: "/weekend-classes" },
  },
  schools: {
    eyebrow: "For schools",
    title: "How we work with schools",
    intro: "Practical STEM lessons, hands-on ICT, school clubs and teacher training for primary, JHS and SHS. We plan everything around your school, and many schools start with a pilot.",
    cta: { label: "Book a consultation", href: contactHref("school") },
    more: { label: "See how it works", href: "/schools" },
  },
  kits: {
    eyebrow: "Kits & hardware",
    title: "The kits we teach with, for your school or home",
    text: "We supply the same classroom-tested robotics and electronics kits we use in lessons, with advice on choosing and help getting started.",
    cta: { label: "Browse kits", href: "/kits" },
    image: "/images/photo-kits.webp",
    imageAlt: "Robot wheels and small gear motors on a wooden block",
  },
  why: {
    eyebrow: "Why StemVerse",
    title: "Practical learning that sticks",
    items: [
      { icon: "hands", title: "Hands-on every lesson", text: "Learners build, code and test. They don't just watch." },
      { icon: "local", title: "Rooted in Ghana", text: "Projects connect technology to everyday life here at home." },
      { icon: "instructors", title: "Trained instructors", text: "Every class is led by a trained StemVerse instructor." },
      { icon: "progress", title: "Progress you can see", text: "Learners present their work, so parents and schools see results." },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Talk to us",
    intro: "Questions about classes, schools or kits? We reply on WhatsApp, by phone or by email.",
  },
};
