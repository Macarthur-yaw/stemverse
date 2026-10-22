import { contactHref } from "./site";

/** Shared with the Free Pilot page. */
export const schoolNeeds = {
  title: "What we need from the school",
  items: [
    "A fixed weekly time slot",
    "A classroom with tables and power sockets",
    "Use of the ICT lab or school laptops, if available",
    "A date for Demo Day",
  ],
};

export const schools = {
  seo: {
    title: "For Schools | StemVerse",
    description:
      "StemVerse plans, teaches and equips practical robotics, coding and electronics lessons for schools across Ghana. Start with a free 6-week pilot.",
  },
  hero: {
    eyebrow: "For schools",
    title: "A complete STEM programme, run for your school",
    intro:
      "StemVerse plans, teaches and equips practical STEM lessons so your school doesn't need its own robotics teacher or lab.",
  },
  gets: {
    eyebrow: "What your school gets",
    title: "Everything you need, from lesson plans to kits",
    items: [
      "A practical robotics, coding and electronics course matched to your pupils' ages",
      "Trained StemVerse instructors who lead every lesson",
      "All the kits and equipment pupils need during lessons",
      "Lesson plans that support your Science and Computing curriculum",
      "Progress tracking: build journals and before-and-after checks",
      "A Demo Day at the end of each programme for parents and the school",
      /** OPEN: owner to confirm the termly report. */
      "A short report to school leadership at the end of each term",
    ],
  },
  ways: {
    eyebrow: "Ways to work with us",
    title: "Choose what suits your school",
    items: [
      { icon: "school", title: "In-school lessons", text: "A weekly lesson in your timetable, alongside Science and Computing.", href: "/student-training" },
      { icon: "club", title: "After-school club", text: "A weekly club for interested pupils, with a Demo Day each term.", href: "/student-training" },
      { icon: "camp", title: "Holiday camp", text: "Short, intensive camps during school vacations.", href: "/student-training" },
      { icon: "kit", title: "Kits for your school", text: "Classroom-tested kits for a STEM corner, club or lab.", href: "/kits" },
      { icon: "pilot", title: "Free pilot", text: "Six weekly lessons and a Demo Day, free for partner schools.", href: "/pilot", featured: true },
    ],
  },
  ctas: [
    { label: "Book a free pilot", href: contactHref("pilot"), variant: "primary" as const },
    { label: "Request a school visit", href: contactHref("training"), variant: "outline" as const },
  ],
};
