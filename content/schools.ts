import { contactHref } from "./site";

/** For Schools page. */
export const schools = {
  seo: {
    title: "For Schools | StemVerse",
    description:
      "StemVerse brings practical coding, robotics, AI and more into primary, JHS and SHS schools across Ghana: lessons in the school day, hands-on ICT, clubs and teacher training.",
  },
  hero: {
    title: "Practical STEM, built into your school",
    intro:
      "We work with primary, JHS and SHS schools across Ghana to plan, equip and teach hands-on coding, robotics, AI and more, in a way that fits your timetable and your learners.",
    ctas: [
      { label: "Book a consultation", href: contactHref("school") },
      { label: "How we work", href: "#how-we-work", variant: "outline" as const },
    ],
  },
  levels: [
    { label: "Primary", text: "Playful first steps in coding, circuits and problem-solving." },
    { label: "JHS", text: "Real programming, robotics, AI and online safety." },
    { label: "SHS", text: "Advanced projects in coding, data science, AI and cybersecurity." },
  ],
  ways: {
    eyebrow: "How we work with schools",
    title: "Four ways to bring StemVerse in",
    intro: "Choose one, or combine them. We'll recommend what fits after we meet.",
    items: [
      {
        icon: "timetable",
        title: "STEM in the school day",
        text: "Weekly hands-on STEM lessons as part of your timetable, taught by StemVerse instructors alongside your Science and Maths.",
      },
      {
        icon: "code",
        title: "Hands-on ICT lessons",
        text: "We teach your timetabled ICT periods through practical coding and making, so learners use computers to create, not just to type.",
      },
      {
        icon: "club",
        title: "School clubs",
        text: "After-school or extracurricular coding and robotics clubs for keen learners, with a showcase each term.",
      },
      {
        icon: "teacher",
        title: "Teacher enablement",
        text: "Training, lesson plans and ongoing support so your own teachers can confidently run practical STEM lessons.",
      },
    ],
  },
  process: {
    eyebrow: "Our process",
    title: "From first meeting to lessons in class",
    intro: "A clear, simple process, planned around your school.",
    steps: [
      {
        title: "Consult",
        text: "We visit or call to understand your goals, learners, timetable and facilities.",
      },
      {
        title: "Propose",
        text: "We send a plan made for your school: subjects, format, levels, schedule and equipment.",
      },
      {
        title: "Pilot",
        optional: true,
        text: "Many schools start with a pilot for a group of learners, so you can see it working before you commit.",
      },
      {
        title: "Set up",
        text: "We arrange kits and equipment, confirm the schedule and brief your staff.",
      },
      {
        title: "Deliver and review",
        text: "Lessons begin. You get regular progress updates, learners show their work, and we review together each term.",
      },
    ],
  },
  gets: {
    eyebrow: "What your school gets",
    title: "Everything needed to teach practical STEM",
    items: [
      "A practical course planned for your learners' ages and level",
      "Trained StemVerse instructors, or training for your own teachers",
      "Kits and equipment, agreed in your proposal",
      "Lesson plans linked to your ICT, Science and Maths teaching",
      "Progress tracking and updates for school leadership",
      "A showcase where learners present their work to parents",
    ],
  },
};
