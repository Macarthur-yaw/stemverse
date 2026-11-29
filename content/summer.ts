import { contactHref } from "./site";

/** Summer School page. OPEN: dates, venue(s), daily schedule. */
export const summer = {
  seo: {
    title: "Summer School | StemVerse",
    description:
      "StemVerse Summer School: practical coding, robotics, AI and more over the long vacation, in person or live online, for learners aged 6 to 17.",
  },
  hero: {
    title: "A summer of building, coding and creating",
    intro:
      "Our summer school turns the long vacation into weeks of hands-on making. Learners join in person or live online, work in age groups, and finish with a showcase of what they built.",
    ctas: [
      { label: "Register interest", href: contactHref("summer") },
      { label: "How it works", href: "#formats", variant: "outline" as const },
    ],
  },
  facts: [
    { label: "When", value: "Long vacation" },
    { label: "Format", value: "In person or online" },
    { label: "Ages", value: "6 to 17" },
    { label: "Ends with", value: "A showcase" },
  ],
  formats: {
    eyebrow: "Two ways to join",
    title: "In person or from home",
    items: [
      {
        icon: "school",
        title: "In person",
        text: "Full days of hands-on building with kits, instructors and other learners, at a StemVerse summer venue.",
      },
      {
        icon: "online",
        title: "Live online",
        text: "The same practical programme, taught live online, for learners who can't travel or prefer to learn from home.",
      },
    ],
  },
  build: {
    eyebrow: "What learners do",
    title: "Practical from day one",
    items: [
      "Choose a track: coding, robotics, AI and more",
      "Learn new skills each day, then use them straight away",
      "Work in teams on a summer project",
      "Present their work at the closing showcase",
    ],
  },
};
