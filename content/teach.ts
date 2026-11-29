/**
 * What We Teach. One entry per subject; the home page cards, the What We Teach
 * page and the subject lists on programme pages all read from `subjects`.
 * OPEN: owner to confirm the topics and age ranges for each subject.
 */

export type Subject = {
  id: string;
  name: string;
  icon: string;
  ages: string;
  /** One line for cards. */
  summary: string;
  /** A short paragraph for the What We Teach page. */
  text: string;
  /** What learners actually do, hands-on. */
  practice: string[];
};

export const subjects: Subject[] = [
  {
    id: "coding",
    name: "Coding",
    icon: "code",
    ages: "Ages 6 to 17",
    summary: "From drag-and-drop blocks to real programming languages.",
    text: "Learners start with visual block coding and move on to text-based programming. Every lesson ends with something that runs.",
    practice: [
      "Write programs that respond to input",
      "Build games, animations and simple apps",
      "Make web pages with HTML and CSS",
      "Find and fix bugs in their own code",
    ],
  },
  {
    id: "robotics",
    name: "Robotics",
    icon: "robot",
    ages: "Ages 6 to 17",
    summary: "Build, wire and program machines that sense and move.",
    text: "Learners put circuits, sensors, motors and code together to build robots, then test and improve them until they work.",
    practice: [
      "Wire circuits on a breadboard",
      "Program microcontrollers such as Arduino",
      "Use sensors to make machines react",
      "Design, build and test their own robots",
    ],
  },
  {
    id: "ai",
    name: "Artificial Intelligence",
    icon: "ai",
    ages: "Ages 10 to 17",
    summary: "Understand how AI works by training and testing models.",
    text: "Learners find out what AI is, how machines learn from examples, and how to use AI tools responsibly, by training simple models themselves.",
    practice: [
      "Train image and sound recognition models",
      "Explore how chatbots and recommendations work",
      "Spot bias and mistakes in AI systems",
      "Use AI tools safely and responsibly",
    ],
  },
  {
    id: "data-science",
    name: "Data Science",
    icon: "data",
    ages: "Ages 12 to 17",
    summary: "Collect, clean, chart and explain real data.",
    text: "Learners gather data, organise it in spreadsheets and code, turn it into charts and explain what it shows.",
    practice: [
      "Collect and organise their own data",
      "Use spreadsheets and Python to analyse it",
      "Turn numbers into clear charts",
      "Present findings and answer questions",
    ],
  },
  {
    id: "maths",
    name: "Maths",
    icon: "maths",
    ages: "Ages 6 to 17",
    summary: "Maths made hands-on, through puzzles, code and building.",
    text: "Learners build number sense, logic and problem-solving by using maths to make things work, not just by working through exercises.",
    practice: [
      "Solve puzzles and logic challenges",
      "Use geometry and measurement in builds",
      "Apply maths in code and data",
      "Strengthen what they learn in class",
    ],
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    icon: "lock",
    ages: "Ages 10 to 17",
    summary: "Learn to stay safe online and how systems are protected.",
    text: "Learners find out how the internet works, how attacks happen and how to defend against them, through hands-on challenges.",
    practice: [
      "Create strong passwords and protect accounts",
      "Spot scams, phishing and fake messages",
      "Learn how encryption keeps data safe",
      "Solve beginner security challenges",
    ],
  },
];

export const teach = {
  seo: {
    title: "What We Teach | StemVerse",
    description:
      "Practical coding, robotics, AI, data science, maths and cybersecurity for learners aged 6 to 17 across Ghana, from primary through JHS and SHS.",
  },
  hero: {
    title: "Six subjects. All of them hands-on.",
    intro:
      "Every StemVerse course is practical. Learners don't just hear about technology: they write the code, wire the circuits, train the models and test their ideas, from primary through JHS and SHS.",
  },
  practiceLabel: "What learners do",
  approach: {
    eyebrow: "How we teach",
    title: "Learning by doing, every lesson",
    items: [
      { icon: "hands", title: "Build first", text: "Learners spend most of every lesson making, coding and testing." },
      { icon: "progress", title: "Step by step", text: "Each skill builds on the last, at a pace that suits each age group." },
      { icon: "local", title: "Real problems", text: "Projects connect to everyday life in Ghana." },
      { icon: "parents", title: "Show the work", text: "Learners present what they built to parents, teachers and peers." },
    ],
  },
};
