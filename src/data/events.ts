export interface Artist {
  name: string;
  role?: string;
}

export interface TesEvent {
  slug: string;
  title: string;
  date: string;
  time: string;
  artists: Artist[];
  description: string;
  posterColor: string;
  ticketUrl?: string;
  instagramUrl?: string;
}

export const events: TesEvent[] = [
  {
    slug: "nocturnal-shift-004",
    title: "NOCTURNAL SHIFT 004",
    date: "2026-04-11",
    time: "23:00 — 08:00",
    artists: [
      { name: "VTSS", role: "Live" },
      { name: "I Hate Models" },
      { name: "Nene H" },
      { name: "TKNST", role: "Resident" },
    ],
    description:
      "The fourth chapter of Nocturnal Shift descends into the deepest layers of industrial techno. No phones. No photos. No compromise.",
    posterColor: "#39ff14",
    ticketUrl: "#",
    instagramUrl: "https://instagram.com/tesclub",
  },
  {
    slug: "concrete-ritual",
    title: "CONCRETE RITUAL",
    date: "2026-04-25",
    time: "23:30 — 10:00",
    artists: [
      { name: "Blawan", role: "Live" },
      { name: "Rebekah" },
      { name: "Phase Fatale" },
      { name: "ZVRRA", role: "Resident" },
    ],
    description:
      "10 hours of relentless techno inside the power station. Raw sound. Concrete walls. Zero pretension.",
    posterColor: "#ff1744",
    ticketUrl: "#",
    instagramUrl: "https://instagram.com/tesclub",
  },
  {
    slug: "signal-noise",
    title: "SIGNAL // NOISE",
    date: "2026-05-09",
    time: "00:00 — 09:00",
    artists: [
      { name: "Surgeon" },
      { name: "Afrodeutsche", role: "Live AV" },
      { name: "SHXCXCHCXSH" },
      { name: "RVVK", role: "Resident" },
    ],
    description:
      "Where frequency meets chaos. An experimental night exploring the boundaries between signal and noise. Expect the unexpected.",
    posterColor: "#b026ff",
    ticketUrl: "#",
    instagramUrl: "https://instagram.com/tesclub",
  },
  {
    slug: "subterranean-vol-12",
    title: "SUBTERRANEAN VOL. XII",
    date: "2026-05-23",
    time: "23:00 — 07:00",
    artists: [
      { name: "Ancient Methods" },
      { name: "Headless Horseman", role: "Live" },
      { name: "Lanark Artefax" },
    ],
    description:
      "The twelfth descent. Industrial frequencies channeled through the bones of the building.",
    posterColor: "#39ff14",
    ticketUrl: "#",
    instagramUrl: "https://instagram.com/tesclub",
  },
];

export const galleryImages = [
  { src: "/gallery/01.jpg", alt: "Strobe lights cutting through smoke" },
  { src: "/gallery/02.jpg", alt: "Crowd silhouettes in red light" },
  { src: "/gallery/03.jpg", alt: "DJ booth industrial setup" },
  { src: "/gallery/04.jpg", alt: "Concrete walls and laser beams" },
  { src: "/gallery/05.jpg", alt: "Dancers in motion blur" },
  { src: "/gallery/06.jpg", alt: "Raw venue architecture" },
  { src: "/gallery/07.jpg", alt: "Sound system close-up" },
  { src: "/gallery/08.jpg", alt: "Outside the power station at night" },
];
