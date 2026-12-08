export type Language = "en" | "no";
export type Localized = Record<Language, string>;

// Set both fields after the group photo and its description are approved.
export const groupPhoto: { src: string; alt: Localized } | null = null;

export interface Member {
  name: string;
  role?: Localized;
  bio: Localized;
  portrait?: string;
  portraitAlt?: Localized;
  yearsDancing?: Localized;
  favouriteStyle?: Localized;
  playfulDetail?: Localized;
}

export const members: Member[] = [
  {
    name: "Adria",
    role: { en: "Choreographer", no: "Koreograf" },
    bio: {
      en: "Our choreographer and the reason Monday comes with a side of sore muscles. She makes us sweat—and makes it look good.",
      no: "Koreografen vår, og grunnen til at mandager ofte kommer med støle muskler på kjøpet. Hun får oss til å svette – og til å se bra ut mens vi gjør det.",
    },
  },
  {
    name: "Zana",
    bio: {
      en: "Our Balkan babe, bringing her own flavour to the Artic Ladies.",
      no: "Vår Balkan-babe, som setter sitt eget preg på Artic Ladies.",
    },
  },
  {
    name: "Elena",
    bio: {
      en: "Our Aussie. Aussie, Aussie, Aussie! Oi, oi, oi!",
      no: "Vår australske dame. Aussie, Aussie, Aussie! Oi, oi, oi!",
    },
  },
  {
    name: "Daniela",
    bio: {
      en: "Our Brazilian lady, adding her own personality to the group.",
      no: "Vår brasilianske dame, med sin helt egen personlighet i gruppa.",
    },
  },
  {
    name: "Theresa",
    bio: {
      en: "Our blonde beauty, bringing her own sparkle to the floor.",
      no: "Vår blonde skjønnhet, som setter sin egen glans på dansegulvet.",
    },
  },
  {
    name: "Hilde",
    bio: {
      en: "Glasses on, sass ready. Hilde brings both.",
      no: "Brillene på og attituden klar. Hilde stiller med begge deler.",
    },
  },
  {
    name: "Ingrid",
    bio: {
      en: "Our newest addition, already giving the long-standing ladies a reason to keep up.",
      no: "Vårt nyeste tilskudd, som allerede får veteranene til å jobbe for å holde følge.",
    },
  },
  {
    name: "Maia",
    bio: {
      en: "Graceful and elegant, with ballroom, ballet and capoeira in her background. We’re only slightly jealous of how effortless she makes it look.",
      no: "Grasiøs og elegant, med selskapsdans, ballett og capoeira i bagasjen. Vi er bare litt misunnelige på hvor lett hun får det til å se ut.",
    },
  },
];

export interface DanceClip {
  title: Localized;
  description: Localized;
  credit: Localized;
  src: string;
  poster: string;
  captions?: { src: string; language: string; label: string };
}

// Update choreography credits once they have been confirmed.
export const clips: DanceClip[] = [
  {
    title: { en: "On stage", no: "På scenen" },
    description: { en: "A moment from an Artic Ladies performance.", no: "Et øyeblikk fra en Artic Ladies-opptreden." },
    credit: { en: "To be confirmed", no: "Avklares" },
    src: "/media/performance-1859-0058.mp4",
    poster: "/media/performance-1859-0058.jpg",
  },
  {
    title: { en: "In the studio", no: "I studioet" },
    description: { en: "Working on choreography together in rehearsal.", no: "Vi jobber med koreografi sammen på øving." },
    credit: { en: "To be confirmed", no: "Avklares" },
    src: "/media/rehearsal-1569-0034.mp4",
    poster: "/media/rehearsal-1569-0034.jpg",
  },
  {
    title: { en: "Practice in motion", no: "Øving i bevegelse" },
    description: { en: "Another little glimpse of rehearsal.", no: "Et lite glimt til fra øvingen." },
    credit: { en: "To be confirmed", no: "Avklares" },
    src: "/media/rehearsal-8311-0016.mp4",
    poster: "/media/rehearsal-8311-0016.jpg",
  },
];
