/**
 * All FAQs, grouped. Programme pages show their own group under "Questions";
 * the FAQ page shows every group. Answers may contain [link text](/path) links.
 * OPEN: owner to confirm answers marked below.
 */

export type FaqItem = { q: string; a: string };
export type FaqGroup = { id: string; title: string; items: FaqItem[] };

const general: FaqGroup = {
  id: "general",
  title: "About StemVerse",
  items: [
    {
      q: "What does StemVerse teach?",
      a: "Coding, robotics, artificial intelligence, data science, maths and cybersecurity. See [What We Teach](/what-we-teach).",
    },
    { q: "Who are your programmes for?", a: "Learners aged 6 to 17, from primary through JHS and SHS." },
    { q: "Does my child need any experience?", a: "No. Every course starts from the basics for its age group and builds up step by step." },
    { q: "Who teaches the classes?", a: "Trained StemVerse instructors lead every class and lesson." },
    { q: "How much does it cost?", a: "Fees depend on the programme. [Contact us](/contact) for a quote." },
    { q: "How do you keep children safe?", a: "See our [child safety commitments](/about#safeguarding)." },
  ],
};

export const weekendFaq: FaqGroup = {
  id: "weekend",
  title: "Weekend classes",
  items: [
    { q: "Are weekend classes online or in person?", a: "Weekend classes are live and online, so your child can join from anywhere in Ghana." },
    {
      q: "What does my child need to join?",
      a: "A laptop or desktop computer with a stable internet connection, and a quiet place to work. A tablet works for some younger classes.",
    },
    {
      q: "Do we need a kit for robotics classes?",
      /** OPEN: confirm how kits work for online robotics. */
      a: "Some robotics courses use a kit at home. We'll tell you which one, and we can supply it. See [Kits](/kits).",
    },
    { q: "How are classes grouped?", a: "By age: 6 to 9, 10 to 13 and 14 to 17, so every class moves at the right pace." },
    {
      q: "Can my child have private lessons?",
      a: "Yes. We offer one-on-one sessions online for learners who want to go further, catch up or get help with a project.",
    },
  ],
};

export const schoolsFaq: FaqGroup = {
  id: "schools",
  title: "For schools",
  items: [
    { q: "Which levels do you work with?", a: "Primary, JHS and SHS. Every programme is planned for your learners' ages and level." },
    {
      q: "Do you provide the equipment?",
      a: "It depends on the plan we agree with you. We can bring kits for lessons, supply a set for your school to keep, or advise on what to buy.",
    },
    {
      q: "Does it fit our timetable and curriculum?",
      a: "Yes. We plan around your school day and link lessons to your ICT, Science and Maths teaching.",
    },
    {
      q: "Can we try it before we commit?",
      a: "Often, yes. We can start with a pilot for a group of learners so you can see it working first. Ask us when we meet.",
    },
    {
      q: "Can you train our own teachers?",
      a: "Yes. Teacher enablement gives your staff the skills and lesson plans to run practical STEM lessons themselves.",
    },
    {
      q: "What does the school need to provide?",
      a: "Usually a time slot, a classroom with tables and power sockets, and the ICT lab or laptops if available. We agree the details in your proposal.",
    },
    { q: "Which areas do you serve?", a: "We work with schools across Ghana. Get in touch wherever your school is." },
  ],
};

export const summerFaq: FaqGroup = {
  id: "summer",
  title: "Summer school",
  items: [
    { q: "When does summer school run?", a: "During the long vacation. [Contact us](/contact?interest=summer) for this year's dates." },
    {
      q: "Is it in person or online?",
      /** OPEN: venue(s) for in-person summer school. */
      a: "Both. Join in person, or take part live online from home. We share the venue and joining details when you register.",
    },
    { q: "Who can join?", a: "Learners aged 6 to 17, grouped by age. No experience is needed." },
    { q: "What will my child take home?", a: "New skills, the projects they built, and the confidence to keep going. Every summer school ends with a showcase." },
  ],
};

export const kitsFaq: FaqGroup = {
  id: "kits",
  title: "Kits & hardware",
  items: [
    { q: "Can I buy a kit for home?", a: "Yes. See [Kits & Hardware](/kits) and send us an enquiry." },
    { q: "Do you deliver?", a: "Yes, across Ghana. We'll confirm delivery when we send your quote." },
  ],
};

export const faq = {
  seo: {
    title: "FAQ | StemVerse",
    description:
      "Answers to common questions about StemVerse weekend classes, programmes for schools, summer school and kits.",
  },
  hero: {
    title: "Questions parents and schools ask",
    intro: "Can't find your answer? Message us on WhatsApp or use the contact form.",
  },
  groups: [general, weekendFaq, schoolsFaq, summerFaq, kitsFaq],
};
