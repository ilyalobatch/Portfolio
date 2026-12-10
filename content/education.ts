import type { Education, Qualification } from "./types";

// Newest first. Facts from the old site and the schools' own sites; `related` links point to the roles and projects
// on this page that use what the programme taught.
export const education: readonly Education[] = [
  {
    period: "Feb — Jul 2023",
    title: "Front-End Development",
    qualification: "certificate",
    school: "Beetroot Academy",
    url: "https://beetroot.academy",
    logo: "beetroot.webp",
    color: "#A9053C",
    points: [
      "Building and maintaining web apps with HTML, CSS, JavaScript and React",
      "Responsive layouts that work the same across browsers",
      "Version control with Git: tracking changes, working with other developers, managing repositories",
    ],
    topics: ["HTML", "CSS", "JavaScript", "React", "Responsive design", "Cross-browser", "Git"],
    related: {
      label: "Led to",
      items: [{ text: "Frontend Developer at Rise-X, from Aug 2023", to: { section: "work" } }],
    },
  },
  {
    period: "Sep 2022 — Dec 2023",
    title: "Transportation Logistics",
    qualification: "master",
    school: "Odesa National Maritime University",
    url: "https://onmu.org.ua",
    city: "Odesa, Ukraine",
    logo: "onmu.webp",
    color: "#1D377D",
    points: [
      "Logistics management: supply chains, inventory control, demand forecasting and logistics network design",
      "Freight forwarding: documentation, customs procedures and international trade rules",
      "The economics of transport: pricing, cost analysis and the financial evaluation of logistics operations",
    ],
    topics: [
      "Supply chain",
      "Inventory control",
      "Demand forecasting",
      "Network design",
      "Freight forwarding",
      "Customs",
      "International trade",
      "Cost analysis",
    ],
    related: {
      label: "Related work",
      items: [
        { text: "Supramarine: freight forwarding and customs", to: { project: "supramarine" } },
        { text: "Rise-X: supply-chain workflows", to: { project: "risex" } },
      ],
    },
  },
  {
    period: "Sep 2018 — Jun 2022",
    title: "Marine Navigation",
    qualification: "bachelor",
    school: 'National University "Odesa Maritime Academy"',
    url: "https://onma.edu.ua",
    city: "Odesa, Ukraine",
    logo: "nuoma.webp",
    color: "#0095D7",
    points: [
      "Celestial and electronic navigation, radar plotting and nautical charts",
      "International maritime law and regulations: SOLAS and COLREGs",
      "Meteorology and oceanography: reading the weather, currents and the behaviour of the sea",
      "Navigation and communication equipment: GPS, ECDIS and AIS",
    ],
    topics: [
      "Celestial navigation",
      "Radar plotting",
      "Nautical charts",
      "SOLAS",
      "COLREGs",
      "Meteorology",
      "Oceanography",
      "GPS · ECDIS · AIS",
    ],
    related: {
      label: "Alongside",
      items: [{ text: "Deck Cadet on container and heavy-lift vessels, 2020 — 2022", to: { section: "work" } }],
    },
  },
];

/** How each qualification is named on its badge. */
export const qualificationLabel: Record<Qualification, string> = {
  certificate: "Certificate",
  master: "Master's degree",
  bachelor: "Bachelor's degree",
};

/** The summary row above the timeline: [singular, plural] labels; the numbers are counted from `education`. */
export const educationSummary = {
  degrees: { icon: "graduation", label: ["university degree", "university degrees"] },
  certificates: { icon: "award", label: ["professional certificate", "professional certificates"] },
  years: { icon: "calendar", label: "years of study" },
} as const;

/** Labels on the education timeline and its cards. */
export const educationCopy = {
  studied: "What I studied",
  /** The timeline's accessible name. */
  list: "Education, newest first",
  /** The accessible name of a card's topic chips. */
  topics: "Topics",
};
