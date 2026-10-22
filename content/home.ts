import { contactHref } from "./site";

export const home = {
  seo: {
    title: "StemVerse | Hands-on STEM and robotics for schools across Ghana",
    description:
      "StemVerse brings practical robotics, coding and electronics to schools across Ghana. Book a free 6-week pilot for your school.",
  },
  hero: {
    headlineStart: "Pupils don't just learn about technology.",
    headlineHighlight: "They build it.",
    lede: "StemVerse brings practical robotics, coding and electronics to schools across Ghana. Pupils wire real circuits, program real machines and build projects that solve problems in their own town.",
    secondaryCta: { label: "See what we offer", href: "#what-we-do" },
    chips: [
      "Hands-on from lesson one",
      "Trained StemVerse instructors",
      "Kits and equipment provided",
      "Free pilot for partner schools",
    ],
  },
  services: {
    eyebrow: "What we do",
    title: "Practical STEM for schools, pupils and parents",
    /** Words inside [[double brackets]] get a highlight. */
    items: [
      {
        title: "STEM training for students",
        text: "Weekly [[hands-on lessons]] in robotics, coding and electronics, run in your school's timetable, as an after-school club or as a holiday camp.",
        href: "/student-training",
        image: "/images/about-coding.webp",
        imageAlt: "Illustration of a laptop with colourful code blocks connected to an Arduino board",
      },
      {
        title: "Hardware and kits",
        text: "Robotics and electronics kits [[chosen for the classroom]], supplied to schools, parents and learners, with guidance on how to use them.",
        href: "/kits",
        image: "/images/kits.webp",
        imageAlt: "Illustration of an open kit box with a microcontroller board, wires, a motor and a wheel",
      },
      {
        title: "One-on-one training",
        text: "[[Personal coaching]] for learners who want to go further, need to catch up, or want help with a project. In person or online.",
        href: "/one-on-one",
        image: "/images/one-on-one.webp",
        imageAlt: "Illustration of a coach and a learner working together at a laptop",
      },
      {
        title: "Free pilot for schools",
        text: "Try StemVerse [[at no cost]]. Six weekly lessons and a Demo Day where parents try what the pupils built.",
        href: "/pilot",
        image: "/images/demo-day.webp",
        imageAlt: "Illustration of a Demo Day station with a project on a table under bunting",
      },
    ],
  },
  skills: {
    label: "What learners build skills in",
    items: [
      { icon: "circuit", label: "Electronics and circuits" },
      { icon: "code", label: "Coding, from blocks to text" },
      { icon: "robot", label: "Robotics" },
      { icon: "sensor", label: "Sensors and automation" },
      { icon: "design", label: "Problem-solving and design" },
      { icon: "team", label: "Teamwork and presenting" },
    ],
  },
  howItWorks: {
    eyebrow: "How it works for schools",
    title: "From first call to a STEM programme that fits your school",
    steps: [
      { title: "Talk to us", text: "Call, WhatsApp or fill in the form. We visit your school." },
      { title: "Start with a free pilot", text: "Six weekly lessons with your pupils, at no cost." },
      { title: "See it at Demo Day", text: "Parents, teachers and the whole school try the projects pupils built." },
      { title: "Continue", text: "Choose the programme that suits your school: timetabled lessons, a club or holiday camps." },
    ],
    cta: { label: "Book a free pilot", href: contactHref("pilot") },
  },
  why: {
    eyebrow: "Why StemVerse",
    title: "Why schools choose StemVerse",
    items: [
      { icon: "hands", title: "Hands-on every lesson", text: "Pupils build and test, not just watch." },
      { icon: "local", title: "Local examples", text: "Lessons connect STEM to everyday life in Ghana, from harbours and mines to cocoa farms and markets." },
      { icon: "kit", title: "Everything provided", text: "We bring the kits, equipment and lesson plans." },
      { icon: "timetable", title: "Fits your timetable", text: "We work around your school day and your Science and Computing lessons." },
      { icon: "parents", title: "Parents see the results", text: "Every programme ends with pupils showing what they built." },
      { icon: "progress", title: "Progress you can see", text: "Build journals and before-and-after checks show what pupils learned." },
    ],
  },
  demoDay: {
    eyebrow: "Demo Day",
    title: "Parents don't just watch. They try everything.",
    text: "At the end of every programme, pupils run their own stations, explain how their project works and invite parents to try it.",
    cta: { label: "Learn about the pilot", href: "/pilot" },
  },
};
