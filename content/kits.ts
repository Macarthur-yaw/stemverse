/**
 * Kits & Hardware page. The kit list is plain data: add, remove or edit kits here
 * without touching any layout code. OPEN: final kit list, contents and prices.
 */

export type Kit = {
  id: string;
  name: string;
  icon: "starter" | "arduino" | "sensors" | "robot" | "classroom" | "parts";
  description: string;
  contents?: string[];
};

export const kitList: Kit[] = [
  {
    id: "starter-electronics",
    name: "Starter electronics kit",
    icon: "starter",
    description: "Everything for first circuits.",
    contents: ["Breadboard", "LEDs", "Resistors", "Buzzer", "Switches", "Wires", "Battery pack"],
  },
  {
    id: "arduino-starter",
    name: "Arduino starter kit",
    icon: "arduino",
    description: "A first programmable board and parts to go with it.",
    contents: ["Arduino-compatible board", "USB cable", "Starter components"],
  },
  {
    id: "sensors-motors",
    name: "Sensors and motors pack",
    icon: "sensors",
    description: "Make projects that sense and move.",
    contents: ["Distance sensor", "Servo motor", "Other common sensors"],
  },
  {
    id: "robotics",
    name: "Robotics kit",
    icon: "robot",
    description: "Build a small robot from the ground up.",
    contents: ["Chassis", "Motors", "Wheels", "Motor driver"],
  },
  {
    id: "classroom-sets",
    name: "Classroom sets",
    icon: "classroom",
    description: "Multiple kits packed for a whole class or club.",
  },
  {
    id: "spare-parts",
    name: "Spare parts",
    icon: "parts",
    description: "Individual components on request.",
  },
];

export const kits = {
  seo: {
    title: "Kits & Hardware | StemVerse",
    description:
      "Classroom-tested robotics and electronics kits for schools, parents and learners across Ghana. Enquire for a quote.",
  },
  hero: {
    eyebrow: "Kits & hardware",
    title: "Robotics and electronics kits for schools and learners",
    intro: "We supply the same reliable, classroom-tested kits we teach with, so schools and families can keep building.",
  },
  audience: {
    eyebrow: "Who it's for",
    items: [
      { icon: "school", title: "Schools", text: "Setting up a STEM corner or club." },
      { icon: "home", title: "Parents", text: "Who want their child to practise at home." },
      { icon: "learner", title: "Learners", text: "Continuing a project of their own." },
    ],
  },
  catalogue: {
    eyebrow: "Kit categories",
    title: "Kits we supply",
    priceNote: "Contact us for a quote",
    enquire: "Enquire",
  },
  included: {
    title: "Included with every kit",
    items: [
      "Advice on choosing the right kit",
      "Setup help and getting-started guidance",
      "Support if something doesn't work",
      /** OPEN: confirm delivery method and cost. */
      "Delivery across Ghana",
    ],
  },
  enquiry: {
    eyebrow: "Ordering",
    title: "Ask about kits",
    text: "There's no online payment for now. Send us an enquiry and we'll reply with a quote, or message us on WhatsApp.",
    whatsappMessage: "Hello StemVerse, I'd like to ask about kits.",
  },
};
