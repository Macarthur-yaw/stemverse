import { contactHref } from "./site";

export const oneOnOne = {
  seo: {
    title: "One-on-One STEM Training | StemVerse",
    description:
      "Personal STEM coaching in coding, electronics and robotics for learners who want to go further, catch up or get help with a project. In person or online.",
  },
  hero: {
    eyebrow: "One-on-one",
    title: "One-on-one STEM training and support",
    intro: "Personal coaching for learners who want to go further, need to catch up, or want help with their own project.",
  },
  help: {
    eyebrow: "What we help with",
    title: "Support shaped around the learner",
    items: [
      { icon: "pace", text: "Learning coding, electronics and robotics at the learner's own pace" },
      { icon: "support", text: "Extra support after school lessons" },
      { icon: "project", text: "Help building, fixing or finishing a personal or school project" },
      { icon: "trophy", text: "Preparing for STEM competitions and science fairs" },
      { icon: "kit", text: "Getting started with a new kit at home" },
    ],
  },
  how: {
    eyebrow: "How it works",
    title: "Four simple steps",
    steps: [
      { title: "Tell us about the learner", text: "Their age, interests and what they want to achieve." },
      { title: "We agree a plan", text: "A plan and schedule that suit the learner and family." },
      /** OPEN: confirm where in-person sessions are possible. */
      { title: "Regular sessions", text: "In person or online, anywhere in Ghana." },
      { title: "Progress updates", text: "Parents receive regular updates on how the learner is doing." },
    ],
  },
  cta: {
    title: "Book a one-on-one session",
    text: "Tell us about the learner and we'll suggest a plan.",
    button: { label: "Book a one-on-one session", href: contactHref("one-on-one") },
  },
};
