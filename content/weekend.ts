import { contactHref } from "./site";

/**
 * Weekend Classes page (live, online).
 * OPEN: class days, times and length; group size; the age-group names (Explorers, Builders, Creators).
 */

export type AgeGroup = {
  id: string;
  ages: string;
  label: string;
  title: string;
  text: string;
  subjects: string[];
};

export const ageGroups: AgeGroup[] = [
  {
    id: "6-9",
    ages: "Ages 6 to 9",
    label: "Explorers",
    title: "First steps in tech",
    text: "Playful, hands-on classes where young learners code with blocks, build simple circuits and solve puzzles.",
    subjects: ["Coding", "Robotics", "Maths"],
  },
  {
    id: "10-13",
    ages: "Ages 10 to 13",
    label: "Builders",
    title: "Making real things work",
    text: "Learners move to real programming, program robots with sensors, and meet AI and online safety.",
    subjects: ["Coding", "Robotics", "AI", "Maths", "Cybersecurity"],
  },
  {
    id: "14-17",
    ages: "Ages 14 to 17",
    label: "Creators",
    title: "Skills for what comes next",
    text: "Teenagers write Python, build advanced projects, work with data and AI, and learn how systems are secured.",
    subjects: ["Coding", "Robotics", "AI", "Data Science", "Cybersecurity"],
  },
];

export const weekend = {
  seo: {
    title: "Weekend Classes (Online) | StemVerse",
    description:
      "Live online weekend classes in coding, robotics, AI, data science, maths and cybersecurity for learners aged 6 to 17, grouped by age.",
  },
  hero: {
    title: "Practical tech classes, every weekend, from home",
    intro:
      "Live online classes led by trained StemVerse instructors. Learners join from anywhere in Ghana, work in small groups with others their age, and build something real in every class.",
    ctas: [
      { label: "Enrol your child", href: contactHref("weekend") },
      { label: "See age groups", href: "#ages", variant: "outline" as const },
    ],
  },
  facts: [
    { label: "Format", value: "Live online" },
    { label: "When", value: "Weekends" },
    { label: "Ages", value: "6 to 17" },
    { label: "Group size", value: "Small groups" },
  ],
  ages: {
    eyebrow: "Age groups",
    title: "Classes grouped by age",
    intro: "Each group learns at the right pace, with projects that grow harder as skills grow.",
  },
  how: {
    eyebrow: "How it works",
    title: "From sign-up to first build",
    steps: [
      { title: "Enrol", text: "Tell us your child's age and interests. We'll recommend a class." },
      { title: "Get set up", text: "We send joining details, and let you know if a kit is needed." },
      { title: "Learn live", text: "Your child joins live classes every weekend and builds as they go." },
      { title: "See progress", text: "Learners show their projects, and you see what they've learned." },
    ],
  },
  oneOnOne: {
    eyebrow: "One-on-one",
    title: "Private sessions, at your child's pace",
    text: "For learners who want to go further, need to catch up, or want help with a project of their own. Sessions are online and planned around your child.",
    points: ["Goals set with you and your child", "Any of our six subjects", "Flexible times", "Help with personal projects"],
    cta: { label: "Ask about one-on-one", href: contactHref("weekend") },
  },
};
