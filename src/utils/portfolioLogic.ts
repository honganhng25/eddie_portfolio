export interface ServiceItem {
  number: string;
  name: string;
  description: string;
  gradient: string;
}

export interface ProjectItem {
  number: string;
  name: string;
  description: string;
  // Short looping clip shown on the card. Falls back to `poster`, then to a plain panel.
  previewVideo?: string;
  // Longer clip played inside the pop-up. When left out, the pop-up plays `previewVideo`.
  fullVideo?: string;
  poster?: string;
  // Extra pictures shown as thumbnails after the visitor clicks the preview.
  gallery: string[];
  // The live website that "Enter the Project" opens. Leave out until the link is known.
  url?: string;
}

export const HERO_ASSETS = {
  bgVideo:
    './assets/aistudio/Blue_Dark_Blue_Gradient_Color_and_Style_Video_Background_55309357.mp4',
  bgImage:
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260729_022513_486985a2-ac8c-4278-91a8-071dcd9fcaff.png&w=1280&q=85',
  frontPortrait:
    './assets/aistudio/HALF_BODY.png',
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#services' },
  { label: 'Projects', href: '#projects' },
] as const;

export const SOCIAL_LINKS = ['Adobe', 'Canva', 'Figma', 'Claude'] as const;

export const FOOTER_LEFT_LINES = [
  'Visuals Producer',
  'Digital Crafter',
  'Obsessed with Art',
] as const;

export const FOOTER_RIGHT_LINES = [
  'A portfolio of',
  'Nguyen Hong Anh (Eddie)',
] as const;

export const ANIMATION_DELAYS = {
  portrait: 300,
  marquee: 500,
  brand: 800,
  yearAndHamburger: 900,
  navBase: 1000,
  navStep: 80,
  socialBase: 1150,
  socialStep: 80,
  creamRule: 1200,
  footerLeft: 1400,
  footerRight: 1550,
  drawerSiteIndexLabel: 250,
  drawerNavBase: 300,
  drawerNavStep: 80,
  drawerFindMeLabel: 500,
  drawerSocialBase: 550,
  drawerSocialStep: 60,
} as const;

export function getDesktopNavDelay(index: number): string {
  return `${ANIMATION_DELAYS.navBase + index * ANIMATION_DELAYS.navStep}ms`;
}

export function getDesktopSocialDelay(index: number): string {
  return `${ANIMATION_DELAYS.socialBase + index * ANIMATION_DELAYS.socialStep}ms`;
}

export function getDrawerNavDelay(index: number, isOpen: boolean): string {
  if (!isOpen) return '0ms';
  return `${ANIMATION_DELAYS.drawerNavBase + index * ANIMATION_DELAYS.drawerNavStep}ms`;
}

export function getDrawerSocialDelay(index: number, isOpen: boolean): string {
  if (!isOpen) return '0ms';
  return `${ANIMATION_DELAYS.drawerSocialBase + index * ANIMATION_DELAYS.drawerSocialStep}ms`;
}

export const MARQUEE_IMAGES: string[] = [
  // Row 1
  './assets/marquee/sidewalk-library-landing.jpg',
  './ky-uc-ha-noi-preview.gif',
  './production-camp-path-preview.gif',
  './living-archive-map-preview.gif',
  // Row 2
  './living-archive-letters-preview.gif',
  './assets/marquee/sidewalk-library-vendor-map.jpg',
  './production-camp-notes-preview.gif',
  './assets/marquee/living-archive-sign-in.jpg',
];

// Each row is repeated until it has at least this many tiles, so the row stays
// wider than the screen while it slides.
export const MARQUEE_MIN_TILES_PER_ROW = 15;

export const ABOUT_TEXT =
  'With years of hands-on experience in creative media and leadership, I focus on production management, graphic design, UI/UX, and AI vibe-coding. I enjoy working with businesses and creators that aim to present their best image and build unforgettable digital experiences together!';

export const SKILLS_HEADING_GRADIENT =
  'linear-gradient(100deg, #0A1440 0%, #0B3BD6 55%, #0FB5E0 100%)';

export const SERVICES_DATA: ServiceItem[] = [
  {
    number: '01',
    name: 'Production & Project Management',
    description:
      'Leading cross-functional teams and creative operations from concept to launch, bringing structure, coordination, and seamless execution to live events, media productions, and digital projects.',
    gradient: 'linear-gradient(100deg, #0A1440 0%, #0B2A9E 100%)',
  },
  {
    number: '02',
    name: 'Branding & Graphic Design',
    description:
      'Building cohesive visual identities, editorial publications, and campaign assets that translate ideas into distinctive visuals and memorable brand experiences.',
    gradient: 'linear-gradient(100deg, #0A1F7A 0%, #0B3BD6 100%)',
  },
  {
    number: '03',
    name: 'UI/UX & Web Design',
    description:
      'Crafting intuitive, visually refined digital interfaces through thoughtful layouts, editorial typography, and user-centered design.',
    gradient: 'linear-gradient(100deg, #0B3BD6 0%, #0D8FE0 100%)',
  },
  {
    number: '04',
    name: 'Visual Storytelling & Motion Direction',
    description:
      'Bringing stories to life through narrative storyboards, motion graphics, and integrated campaigns that spark emotion and drive audience engagement.',
    gradient: 'linear-gradient(100deg, #0B5FE0 0%, #0FB5E0 100%)',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    number: '01',
    name: 'Ký Ức Hà Nội',
    description:
      'Recording everyday life in these zones through oral histories, 3D digitization, and spatial mapping, documenting the spaces, routines, and stories at risk of disappearing.',
    previewVideo: './assets/projects/ky-uc-ha-noi-preview.mp4',
    fullVideo: './assets/projects/ky-uc-ha-noi-walkthrough.mp4',
    poster: './assets/projects/ky-uc-ha-noi-landing.jpg',
    gallery: [
      './assets/projects/ky-uc-ha-noi-landing.jpg',
      './assets/projects/ky-uc-ha-noi-then-and-now.jpg',
      './assets/projects/ky-uc-ha-noi-map.jpg',
      './assets/projects/ky-uc-ha-noi-location-card.jpg',
      './assets/projects/ky-uc-ha-noi-narrator-intro.jpg',
      './assets/projects/ky-uc-ha-noi-tour-guide.jpg',
      './assets/projects/ky-uc-ha-noi-memory-fragment.jpg',
    ],
    url: 'https://ky-uc-ha-noi.vercel.app/',
  },
  {
    number: '02',
    name: 'A Living Archive',
    description:
      'An interactive digital archive for family letters with a nostalgic aesthetic and smooth reveal animations.',
    previewVideo: './assets/projects/living-archive.mp4',
    poster: './assets/projects/living-archive-map.jpg',
    gallery: [
      './assets/projects/living-archive-letters.jpg',
      './assets/projects/living-archive-map.jpg',
      './assets/projects/living-archive-letter-vietnamese.jpg',
      './assets/projects/living-archive-letter-english.jpg',
      './assets/projects/living-archive-translate.jpg',
      './assets/projects/living-archive-heritage-commons.jpg',
      './assets/projects/living-archive-sign-in.jpg',
    ],
    url: 'https://alivingarchive.netlify.app/',
  },
  {
    number: '03',
    name: 'A Sidewalk Library',
    description:
      'A community-driven digital platform celebrating and preserving Hanoi’s sidewalk culture.',
    previewVideo: './assets/projects/sidewalk-library-preview.mp4',
    fullVideo: './assets/projects/sidewalk-library-walkthrough.mp4',
    poster: './assets/projects/sidewalk-library-landing.jpg',
    gallery: [
      './assets/projects/sidewalk-library-landing.jpg',
      './assets/projects/sidewalk-library-community-stories.jpg',
      './assets/projects/sidewalk-library-sign-in.jpg',
      './assets/projects/sidewalk-library-share-a-story.jpg',
      './assets/projects/sidewalk-library-vendor-map-profile.jpg',
      './assets/projects/sidewalk-library-vendor-map-list.jpg',
      './assets/projects/sidewalk-library-vendor-profile.jpg',
    ],
    url: 'https://the-sidewalk-library.ai.studio/',
  },
  {
    number: '04',
    name: 'Production Camp',
    description:
      'One lesson a day. Keep the flame alive.',
    previewVideo: './assets/projects/production-camp-preview.mp4',
    fullVideo: './assets/projects/production-camp-walkthrough.mp4',
    poster: './assets/projects/production-camp-daily-path.jpg',
    gallery: [
      './assets/projects/production-camp-daily-path.jpg',
      './assets/projects/production-camp-unit-2.jpg',
      './assets/projects/production-camp-unit-3.jpg',
      './assets/projects/production-camp-unit-4.jpg',
      './assets/projects/production-camp-my-notes.jpg',
      './assets/projects/production-camp-tool-matrix.jpg',
      './assets/projects/production-camp-streak-simulator.jpg',
      './assets/projects/production-camp-lesson-intro.jpg',
      './assets/projects/production-camp-cheat-sheet.jpg',
      './assets/projects/production-camp-deep-dive.jpg',
      './assets/projects/production-camp-ui-wireframe.jpg',
      './assets/projects/production-camp-exercise.jpg',
      './assets/projects/production-camp-quick-note.jpg',
      './assets/projects/production-camp-wrong-answer.jpg',
    ],
    url: 'https://productioncamp.netlify.app/#path',
  },
];

export interface ProjectMedia {
  kind: 'video' | 'image';
  src: string;
  poster?: string;
}

// Everything the project pop-up can show, in order: the clip first, then the pictures.
export function getProjectMedia(project: ProjectItem): ProjectMedia[] {
  const media: ProjectMedia[] = [];
  const video = project.fullVideo ?? project.previewVideo;
  if (video) {
    media.push({ kind: 'video', src: video, poster: project.poster });
  } else if (project.poster) {
    media.push({ kind: 'image', src: project.poster });
  }
  for (const src of project.gallery) media.push({ kind: 'image', src });
  return media;
}

export function splitAndTripleMarqueeImages(images: string[] = MARQUEE_IMAGES): {
  row1: string[];
  row2: string[];
  row1Count: number;
  row2Count: number;
} {
  const half = Math.ceil(images.length / 2);
  const first = images.slice(0, half);
  const second = images.slice(half);
  const repeat = (row: string[]): string[] => {
    if (row.length === 0) return [];
    const times = Math.max(3, Math.ceil(MARQUEE_MIN_TILES_PER_ROW / row.length));
    return Array.from({ length: times }, () => row).flat();
  };
  return {
    row1: repeat(first),
    row2: repeat(second),
    row1Count: first.length,
    row2Count: second.length,
  };
}

export function calculateMarqueeOffset(
  scrollY: number,
  sectionTop: number,
  innerHeight: number
): { offset: number; row1TranslateX: number; row2TranslateX: number } {
  const offset = (scrollY - sectionTop + innerHeight) * 0.3;
  const row1TranslateX = offset - 200;
  const row2TranslateX = -(offset - 200);
  return { offset, row1TranslateX, row2TranslateX };
}

export function calculateCardStackTransform(
  index: number,
  totalCards: number
): { targetScale: number; topOffsetPx: number } {
  const targetScale = Number((1 - (totalCards - 1 - index) * 0.03).toFixed(4));
  const topOffsetPx = index * 28;
  return { targetScale, topOffsetPx };
}

export function calculateCharRange(
  charIndex: number,
  totalChars: number
): [number, number] {
  if (totalChars <= 0) return [0, 1];
  return [charIndex / totalChars, (charIndex + 1) / totalChars];
}

export interface ContactLink {
  kind: 'phone' | 'linkedin' | 'facebook' | 'email';
  label: string;
  value: string;
  href: string;
}

export const CONTACT_LINKS: ContactLink[] = [
  {
    kind: 'phone',
    label: 'Phone',
    value: '(+84) 946823999',
    href: 'tel:+84946823999',
  },
  {
    kind: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/hồng-anh-nguyễn-41a2932bb',
    href: encodeURI('https://www.linkedin.com/in/hồng-anh-nguyễn-41a2932bb'),
  },
  {
    kind: 'facebook',
    label: 'Facebook',
    value: 'facebook.com/nguyen.anh.980960',
    href: 'https://web.facebook.com/nguyen.anh.980960',
  },
  {
    kind: 'email',
    label: 'Email',
    value: 'nguyenhonganhssu@gmail.com',
    href: 'mailto:nguyenhonganhssu@gmail.com',
  },
];

// Where the "Send Inquiry" form delivers messages.
export const INQUIRY_EMAIL = 'nguyenhonganhssu@gmail.com';

// FormSubmit forwards a posted form to the address in the URL, with no server of our own.
// The first message ever sent to an address triggers a one-time activation email to it.
export const INQUIRY_ENDPOINT = `https://formsubmit.co/ajax/${INQUIRY_EMAIL}`;

export interface InquiryFields {
  name: string;
  email: string;
  service: string;
  message: string;
}

export function buildInquiryPayload(fields: InquiryFields): Record<string, string> {
  return {
    name: fields.name.trim(),
    email: fields.email.trim(),
    discipline: fields.service,
    message: fields.message.trim(),
    _subject: `Portfolio inquiry from ${fields.name.trim()}`,
    _template: 'table',
    _captcha: 'false',
  };
}

// Fallback when the form service cannot be reached: opens the visitor's own mail app.
export function buildInquiryMailto(fields: InquiryFields): string {
  const subject = `Portfolio inquiry from ${fields.name.trim()}`;
  const body = [
    `Name: ${fields.name.trim()}`,
    `Email: ${fields.email.trim()}`,
    `Discipline: ${fields.service}`,
    '',
    fields.message.trim(),
  ].join('\n');
  return `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
