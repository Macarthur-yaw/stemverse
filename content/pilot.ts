import { contactHref } from "./site";

export type JourneyPhase = "skills" | "projects" | "demo";

/** Free Pilot page. Use only facts from the owner's pilot document. */
export const pilot = {
  seo: {
    title: "Free Pilot Programme | StemVerse",
    description:
      "The StemVerse Pilot Programme: a free 6-week, hands-on STEM and robotics course run inside your school, ending with a Demo Day for parents.",
  },
  hero: {
    eyebrow: "Free for partner schools",
    titleStart: "The StemVerse Pilot Programme:",
    titleHighlight: "Build Our Future Town",
    lede: "A free, 6-week, hands-on STEM and robotics course that StemVerse runs inside your school. Pupils learn the basics, then build their own working projects and show them to parents at Demo Day.",
    chips: [
      "6 weeks",
      "1 lesson of 75 minutes a week",
      "Projects built by the pupils themselves",
      "Demo Day in week 7",
      "Free for partner schools",
    ],
    download: {
      label: "Download the pilot overview (PDF)",
      href: "/files/stemverse-pilot-programme.pdf",
    },
  },
  glance: {
    eyebrow: "At a glance",
    title: "Who, when and how",
    facts: [
      { icon: "pupils", title: "Pupils", text: "20 to 24 pupils aged 10 to 12. Pupils start from zero." },
      { icon: "teams", title: "Teams", text: "Teams of 4, girls and boys together, with roles that rotate each week." },
      { icon: "timetable", title: "Timetable", text: "1 lesson of 75 minutes a week for 6 weeks, then Demo Day in week 7." },
      { icon: "instructors", title: "Instructors", text: "Trained StemVerse instructors lead every lesson." },
    ],
    /** `value` counts up on scroll. */
    numbers: [
      { value: 6, label: "Weekly lessons in school" },
      { value: 75, suffix: " min", label: "Per lesson" },
      { value: 24, prefix: "20–", label: "Pupils aged 10 to 12" },
      { text: "Free", label: "For partner schools" },
    ] as { value?: number; text?: string; prefix?: string; suffix?: string; label: string }[],
  },
  journey: {
    eyebrow: "The 6-week journey",
    title: "Three weeks of skills, three weeks of projects, then Demo Day",
    phases: [
      { id: "skills", label: "Skills", weeks: "Weeks 1–3" },
      { id: "projects", label: "Projects", weeks: "Weeks 4–6" },
      { id: "demo", label: "Demo Day", weeks: "Week 7" },
    ] as { id: JourneyPhase; label: string; weeks: string }[],
    steps: [
      { week: "Week 1", phase: "skills", title: "Welcome to STEM", text: "What STEM is, with examples from daily life; a first electric circuit." },
      { week: "Week 2", phase: "skills", title: "Meet the Arduino", text: "Block coding to make lights blink and a buzzer beep." },
      { week: "Week 3", phase: "skills", title: "Sensors and Motors", text: "A sensor that detects a hand, and a motor that reacts." },
      { week: "Week 4", phase: "projects", title: "Build: Assemble", text: "Teams put their project together with step-by-step picture guides." },
      { week: "Week 5", phase: "projects", title: "Build: Code and Test", text: "Teams program, test and fix their project until it works every time." },
      { week: "Week 6", phase: "projects", title: "Finish and Present", text: "Posters, 1-minute pitches and Demo Day practice." },
      { week: "Week 7", phase: "demo", title: "Demo Day", text: "Parents, teachers and the whole school try every project." },
    ] as { week: string; phase: JourneyPhase; title: string; text: string }[],
    achievableTitle: "How we make it achievable",
    achievable: [
      { icon: "tested", text: "Every project is built and tested by StemVerse first." },
      { icon: "plug", text: "Parts plug together with no soldering." },
      { icon: "guide", text: "Step-by-step picture guides." },
      { icon: "code", text: "Teams adjust a ready-made program." },
      { icon: "help", text: "Extra help for any team that falls behind." },
    ],
  },
  outcomes: {
    eyebrow: "Outcomes",
    title: "What pupils will be able to do",
    items: [
      "Explain what Science, Technology, Engineering and Maths mean in daily life",
      "Build a simple electric circuit",
      "Write and change a simple block-code program",
      "Use a sensor and a motor to make a machine react by itself",
      "Work in a team and present their work to adults",
    ],
  },
  demoDay: {
    eyebrow: "Demo Day · Week 7",
    title: "Parents don't just watch. They try everything.",
    text: "About 2 hours in week 7, ideally on a PTA day or Friday afternoon. Each team runs a station, explains the problem it solves and invites guests to try it.",
    meta: "About 2 hours · PTA day or Friday afternoon",
    stations: [
      { title: "Run a station", text: "Each team runs a station for the project it built." },
      { title: "Explain the problem", text: "Pupils explain the problem their project solves." },
      { title: "Show how it works", text: "Teams walk guests through how their project works." },
      { title: "Invite guests to try", text: "Parents and guests try every project for themselves." },
    ],
    photo: "/images/demo-day.webp",
    photoAlt: "Illustration of a Demo Day station with a project on a table under bunting",
  },
  progress: {
    title: "How we track progress",
    items: [
      { title: "Build journal", text: "One page a week: pupils draw their build, label the parts and note what went wrong and how they fixed it." },
      { title: "Before-and-after check", text: "A short picture quiz in week 1 and again in week 6, so the school sees how much pupils learned." },
    ],
  },
  cta: {
    title: "Book a free pilot for your school",
    text: "Tell us about your school and we'll arrange a visit.",
    button: { label: "Book a free pilot for your school", href: contactHref("pilot") },
  },
};
