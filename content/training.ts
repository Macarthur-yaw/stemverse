import { contactHref } from "./site";

export const training = {
  seo: {
    title: "Student Training | StemVerse",
    description:
      "Hands-on STEM training for learners aged 8 to 15: in-school lessons, after-school clubs and holiday camps in robotics, coding and electronics.",
  },
  hero: {
    eyebrow: "Student training",
    title: "Hands-on STEM training for students",
    intro:
      "Our courses take learners from their first circuit to programming machines that sense and react. Every course is practical and ends with learners showing what they built.",
  },
  formats: {
    eyebrow: "Formats",
    title: "Three ways to learn with us",
    items: [
      { icon: "school", title: "In-school lessons", text: "A weekly lesson in your timetable, alongside Science and Computing." },
      { icon: "club", title: "After-school club", text: "A weekly club for interested pupils, with a Demo Day each term." },
      /** OPEN: holiday camp dates and venue. */
      { icon: "camp", title: "Holiday camps", text: "Short, intensive camps during school vacations where learners complete a full build." },
    ],
  },
  topics: {
    eyebrow: "What learners cover",
    title: "Practical topics, built up step by step",
    items: [
      { icon: "circuit", title: "Electricity and circuits", text: "How electricity flows, and building circuits that work." },
      { icon: "arduino", title: "Arduino and block coding", text: "Programming a small computer by dragging code blocks." },
      { icon: "sensor", title: "Sensors, motors and automation", text: "Machines that notice the world and react to it." },
      { icon: "robot", title: "Robotics", text: "Putting sensors, motors and code together into robots." },
      { icon: "design", title: "Design and problem-solving", text: "Planning, testing and improving a design." },
      { icon: "team", title: "Teamwork and presenting", text: "Working in teams and explaining their work to adults." },
    ],
  },
  path: {
    eyebrow: "Learning path",
    title: "Explore, build, create",
    /** OPEN: the owner may rename the stages or set ages for each. */
    intro: "Learners move through three stages as their skills grow.",
    stages: [
      { title: "Explore", text: "Circuits and first code." },
      { title: "Build", text: "Sensors, motors and robots." },
      { title: "Create", text: "Learners design their own solutions to local problems." },
    ],
  },
  ctas: [
    { label: "Book a free pilot", href: contactHref("pilot"), variant: "primary" as const },
    { label: "Ask about a club or camp", href: contactHref("training"), variant: "outline" as const },
  ],
};
