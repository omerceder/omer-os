/**
 * Everything user-visible that is about Omer: edit this file to change the site's
 * text, links and pictures. Pictures and the resume PDF are files in public/, written here from
 * the site root (public/images/me.jpg is `/images/me.jpg`); the build stops if one is missing.
 * Placeholders in [brackets] stay visible until filled in.
 */
import type {
  AboutOs,
  BlueScreen,
  BootScreen,
  ComputerItem,
  Education,
  Homepage,
  MailCopy,
  OsBrand,
  Profile,
  Project,
  RecycledFile,
  Resume,
  Seo,
  SiteLabels,
} from './types';

export const profile: Profile = {
  name: 'Omer Ceder',
  jobTitle: 'Senior Full Stack Developer',
  email: 'omerceder@gmail.com',
  githubUrl: 'https://github.com/omerceder',
  linkedinUrl: 'https://www.linkedin.com/in/omer-ceder-34b866123/',
  sourceUrl: 'https://github.com/omerceder/omer-os',
  formspreeFormId: 'mqpbpdgq',
};

export const osBrand: OsBrand = {
  owner: 'Omer',
  product: 'OS',
  edition: 'Portfolio',
  browserName: 'StarSurfer Navigator',
  browserShortName: 'StarSurfer',
  mailName: 'Omer Mail',
  biosVendor: 'OmerTek',
  biosName: 'Portfolio BIOS',
};

/** "Omer OS": window titles, the Start menu, the About dialog and the blue screen. */
export const osName = `${osBrand.owner} ${osBrand.product}`;

/** Site title, used for `document.title` ("<page> — Omer OS"). */
export const SITE_TITLE = `${osName} — ${profile.name}, ${profile.jobTitle}`;

/** Shared by the homepage's Experience section and the résumé. */
const EDUCATION: readonly Education[] = [
  {
    degree: 'Full Stack Web Developer course',
    institution: 'John Bryce Training Center',
    year: '2016',
  },
  { degree: 'BA, Social Studies', institution: 'Ben-Gurion University of the Negev', year: '2015' },
];

/** The first project is the featured one on the homepage. */
export const projects: readonly Project[] = [
  {
    slug: 'omer-os',
    name: 'Omer OS (this site)',
    tagline: 'This portfolio, built as a late-90s desktop you can click around in.',
    description:
      'A portfolio that works like a desktop from 1999: draggable windows, a Start menu, Minesweeper, Paint and a browser that opens my homepage. I built it to show front-end craft: a typed window manager, pixel-perfect styling against a design, and full keyboard access.',
    role: 'Solo build',
    result: '110 KB of JavaScript on first load (gzipped), 215 unit tests',
    year: '2026',
    stack: ['TypeScript', 'React 19', 'Vite', 'Tailwind CSS v4', 'Vitest', 'Playwright'],
    demoUrl: 'https://omerceder.dev',
    sourceUrl: profile.sourceUrl,
    screenshot: {
      src: '/images/omer-os-desktop.webp',
      alt: 'The Omer OS desktop with the StarSurfer browser open on Omer’s homepage.',
    },
    caseStudy: {
      timeline: 'December 2026',
      team: 'Solo, with AI coding agents',
      type: 'Side project',
      problem:
        'Most developer portfolios look the same: a hero, three cards and a contact form, skimmed in seconds. I wanted a page recruiters remember and actually play with, without hiding the facts they came for.',
      built: [
        'A small window manager: one typed reducer opens, focuses, minimizes, maximizes and closes windows, and drag and resize update only the moving window, once per frame.',
        'Windows 98 styling from a single Tailwind v4 theme file, matched to the design pixel for pixel and frozen by Playwright visual tests.',
        'Nine apps, each lazy-loaded and wrapped in its own error boundary: the browser with my homepage, mail through Formspree, the résumé, Minesweeper, Paint and more.',
        'Made with Claude Code: I designed and specced the site, planned it in stages and reviewed every change, while Claude Code wrote much of the code and the tests and CI checked each step.',
      ],
      highlight:
        'Minesweeper’s first click must never hit a mine, but the game runs in a pure reducer that React may call twice. So the mines go down on the first click, away from it and its neighbours, drawn from a list of random numbers that can be replayed.',
      snippetFile: 'src/apps/minesweeper/logic.ts',
      snippet: `export function plantMines(cells: Cell[], safeIndex: number, random: () => number): void {
  const banned = new Set([safeIndex, ...neighbours(safeIndex)]);
  const free = cells.map((_, index) => index).filter((index) => !banned.has(index));
  for (let placed = 0; placed < MINE_COUNT; placed++) {
    const [index] = free.splice(Math.floor(random() * free.length), 1);
    const cell = index === undefined ? undefined : cells[index];
    if (cell) cell.hasMine = true;
  }
  cells.forEach((cell, index) => {
    cell.adjacent = neighbours(index).filter((n) => cells[n]?.hasMine).length;
  });
}`,
      results: [
        { value: '110 KB', label: 'JavaScript on first load, gzipped' },
        { value: '215', label: 'Unit tests' },
        { value: '9', label: 'Apps on the desktop' },
      ],
      learned:
        'Writing the logic as small, pure, tested modules first made the interface the easy part, and screenshot tests caught every pixel that drifted from the design.',
      gallery: [
        { caption: 'The desktop at 1440 × 900', src: '/images/omer-os-desktop.webp' },
        { caption: 'Experience, written as release notes', src: '/images/omer-os-experience.webp' },
      ],
    },
  },
  {
    slug: 'movehq',
    name: 'MoveHQ',
    tagline:
      "A shared dashboard I built for my family's apartment move, to replace scattered spreadsheets and chats. It has a task board, a Gantt timeline, a budget with installments and receipts, box tracking, checklists, an Israeli mortgage simulator, and Google Drive and Calendar sync, in Hebrew and English. I'm now opening it up to other users.",
    description:
      "A shared dashboard I built for my family's apartment move, to replace scattered spreadsheets and chats. I'm now opening it up to other users.",
    role: '',
    result: '',
    year: '2026',
    stack: ['Next.js 16', 'TypeScript', 'Tailwind', 'Zustand', 'Supabase', 'Vercel'],
    demoUrl: 'https://movehq.co.il',
  },
];

/** The GeoCities homepage inside StarSurfer. */
export const homepage: Homepage = {
  pageTitle: "Omer's Homepage",
  marquee: [
    { text: '★ WELCOME TO MY HOMEPAGE ★', tone: 'yellow' },
    { text: 'NOW OPEN TO FRONT-END & FULL STACK ROLES', tone: 'lime' },
    { text: '★ PLEASE SIGN MY GUESTBOOK ★', tone: 'cyan' },
  ],
  welcome: '~*~ Welcome to ~*~',
  title: "Omer's Homepage!",
  tagline: 'Senior Full Stack Developer · front-end oriented · TypeScript + React',
  underConstruction: 'UNDER CONSTRUCTION',
  lastUpdated: '12/13/2026',
  navigateHeading: '~ Navigate ~',
  resumeNavLabel: 'My resume',
  status: 'STATUS: AVAILABLE FOR HIRE',
  sections: [
    { id: 'about', heading: 'About Me', navLabel: 'About me' },
    { id: 'projects', heading: 'My Projects', navLabel: 'My projects' },
    { id: 'skills', heading: 'Skills', navLabel: 'Skills' },
    { id: 'experience', heading: 'Experience', navLabel: 'Experience' },
    { id: 'guestbook', heading: 'Guestbook', navLabel: 'Guestbook' },
    { id: 'links', heading: 'Cool Links', navLabel: 'Cool links' },
  ],
  about: {
    photo: {
      src: '/images/me.jpg',
      alt: 'Omer Ceder smiling at his desk, a CRT monitor behind him',
    },
    photoLabel: '[ your photo ]',
    photoCaption: 'me.jpg (24 KB, loads fast on 56k!)',
    greeting: "Hi! I'm Omer",
    greetingRest: ', a full stack developer who leans front-end.',
    paragraphs: [
      "Most days you'll find me in TypeScript and React, turning designs into fast, accessible interfaces and wiring them up to clean, typed APIs.",
      "I've spent 10+ years turning product ideas into live web apps, most recently on growth teams at Guardio, Lusha and Riskified. I own features end to end, from the UI to Node.js and Python services on AWS and GCP, I've led a small team at Riskified, and I use custom Claude Code skills, MCP integrations and multi-agent workflows to ship faster.",
    ],
    facts: [
      { label: 'Based in:', value: 'Tel Aviv, Israel' },
      { label: 'Stack:', value: 'TypeScript · React · Next.js · Node.js' },
    ],
    availabilityLabel: 'Status:',
    availability: 'open to Front-End & Full Stack roles',
    resumeButton: 'Download my resume',
    githubButton: 'GitHub',
    linkedinButton: 'LinkedIn',
    mailButton: 'E-mail me',
  },
  projects: {
    featuredLabel: '★ FEATURED PROJECT ★',
    screenshotLabel: '[ screenshot.png ]',
    caseStudyScreenshotLabel: '[ hero-screenshot.png ]',
    moreLink: 'More of my stuff lives on GitHub »',
  },
  skills: {
    dailyHeading: '★ I use these every day',
    daily: [
      'TypeScript',
      'React',
      'Next.js',
      'HTML & CSS',
      'Tailwind CSS',
      'Node.js & REST APIs',
      'Web performance',
    ],
    comfortableHeading: '☆ Comfortable with',
    comfortable: [
      'Python',
      'PHP & WordPress',
      'SQL, Postgres & Supabase',
      'React Native',
      'Optimizely A/B tests',
      'AWS',
      'GCP & BigQuery',
      'Kubernetes',
      'Claude Code, MCP & Cursor',
    ],
  },
  experience: [
    {
      version: 'v6.0',
      isCurrent: true,
      role: 'Senior Full Stack Developer',
      company: 'Guardio',
      period: '2026 – present',
      changes: [
        {
          kind: 'Added',
          text: 'acquisition and retention features for the B2C Growth team, end to end',
        },
        {
          kind: 'Improved',
          text: 'shipping pace: 2 to 3 production-ready tasks a day, about 2 experiments a week',
        },
        { kind: 'Added', text: 'React Native work with the Mobile team' },
      ],
    },
    {
      version: 'v5.0',
      isCurrent: false,
      role: 'Senior Front-End Developer',
      company: 'Truvid',
      period: '2024 – 2026',
      changes: [
        {
          kind: 'Added',
          text: 'the Vertical Player, a video carousel and a rebrand redesign of the core video player',
        },
        {
          kind: 'Improved',
          text: 'player versions, with about 5–12% lift in internal experiments',
        },
      ],
    },
    {
      version: 'v4.0',
      isCurrent: false,
      role: 'Full Stack Developer',
      company: 'Lusha',
      period: '2022 – 2024',
      changes: [
        {
          kind: 'Added',
          text: 'a Companies Directory on Lusha’s data via REST APIs, an ROI calculator and a sales script generator',
        },
        {
          kind: 'Improved',
          text: 'Lusha’s websites, with reusable React components and Optimizely A/B tests',
        },
      ],
    },
    {
      version: 'v3.0',
      isCurrent: false,
      role: 'Full Stack Web Developer and Team Lead',
      company: 'Riskified',
      period: '2018 – 2022',
      changes: [
        {
          kind: 'Added',
          text: 'riskified.com and the company’s other websites, as Marketing’s first developer',
        },
        {
          kind: 'Improved',
          text: 'the team: promoted to Team Lead, recruited and managed a developer',
        },
      ],
    },
    {
      version: 'v2.0',
      isCurrent: false,
      role: 'Full Stack Web Developer',
      company: 'Query Solutions',
      period: '2016 – 2017',
      changes: [
        {
          kind: 'Added',
          text: 'client WordPress sites from scratch, including WooCommerce stores',
        },
        { kind: 'Improved', text: 'client sites with custom WordPress plugins' },
      ],
    },
    {
      version: 'v1.0',
      isCurrent: false,
      role: 'Full Stack Developer',
      company: 'Treepodia',
      period: '2016 – 2017',
      changes: [{ kind: 'Added', text: 'website development and customer code integrations' }],
    },
  ],
  education: EDUCATION,
  guestbook: {
    invitation: 'Please sign my guestbook! It goes straight to my inbox, and I read every entry.',
    button: 'Sign the guestbook',
    emailIntro: 'or e-mail me at',
  },
  coolLinks: [
    {
      label: 'My GitHub »',
      destination: { kind: 'web', href: profile.githubUrl },
      note: 'all my code, the good and the experimental',
    },
    {
      label: 'My LinkedIn »',
      destination: { kind: 'web', href: profile.linkedinUrl },
      note: 'the serious version of this page',
    },
    { label: 'My resume (PDF) »', destination: { kind: 'resume' } },
    {
      label: "This site's source code »",
      destination: { kind: 'web', href: profile.sourceUrl },
      note: 'React + TypeScript + Vite',
    },
  ],
  webring: {
    name: '★ Front-End Webring ★',
    intro: 'This site is a proud member of the',
    links: [
      { label: '« Previous', href: '/webring/previous' },
      { label: 'Random', href: '/webring/random' },
      { label: 'Next »', href: '/webring/next' },
    ],
  },
  badges: [
    { lines: ['STARSURFER', 'NOW!'], look: 'navy' },
    { lines: ['MADE WITH', 'REACT'], look: 'black' },
    { lines: ['TYPESCRIPT', 'INSIDE'], look: 'white' },
    { lines: ['POWERED BY', 'VITE'], look: 'maroon' },
    { lines: ['Y2K', 'COMPLIANT'], look: 'lime' },
    { lines: ['BEST VIEWED', '800 × 600'], look: 'grey' },
    { lines: ['MADE WITH', 'CLAUDE CODE'], look: 'coral', href: '/projects/omer-os' },
  ],
  visitorCount: 1337,
  visitorLabel: 'You are visitor number',
  credit: '© 2026 Omer Ceder · Built with React, TypeScript & Vite',
  bestViewed: 'Best viewed with StarSurfer Navigator 4.0 at 800 × 600 or higher.',
};

/** BIOS boot screen. */
export const bootScreen: BootScreen = {
  header: [
    [
      { text: 'OmerTek Modular BIOS v4.2.0', tone: 'white' },
      { text: ', A Portfolio-Ready System' },
    ],
    [{ text: 'Copyright (C) 1999-2026, OmerTek Software, Inc.' }],
    [],
    [{ text: 'OMER-DEV', tone: 'yellow' }, { text: '  Full Stack Developer, front-end oriented' }],
  ],
  selfTest: [
    [{ text: 'Main Processor : Full Stack Developer @ 1999 MHz' }],
    [{ text: 'Memory Test    : ' }, { text: '65536K OK', tone: 'white' }],
    [{ text: 'Detecting IDE Primary Master   ... ' }, { text: 'TypeScript', tone: 'cyan' }],
    [{ text: 'Detecting IDE Primary Slave    ... ' }, { text: 'React', tone: 'cyan' }],
    [{ text: 'Detecting IDE Secondary Master ... ' }, { text: 'Node.js', tone: 'cyan' }],
    [{ text: 'Detecting IDE Secondary Slave  ... ' }, { text: 'Vite', tone: 'cyan' }],
    [{ text: 'Loading PORTFOLIO.SYS ................ ' }, { text: 'OK', tone: 'green' }],
    [{ text: 'Mounting C:\\PROJECTS ................. ' }, { text: 'OK', tone: 'green' }],
    [
      { text: 'Checking coffee level ................ ' },
      { text: 'LOW (continuing anyway)', tone: 'yellow' },
    ],
  ],
  starting: 'Starting Omer OS...',
};

/** Splash footer. */
export const splashCredit = '© 2026 Omer Ceder · Built with React, TypeScript & Vite';

/** Omer Mail. */
export const mail: MailCopy = {
  placeholders: {
    from: 'you@company.com',
    subject: 'Hello from your website!',
    message: 'Hi Omer, I saw your site and…',
  },
  starterMessage: 'Hi Omer,\n\nI loved your site! I’m reaching out because ',
  readyStatus: 'Ready. Your message goes straight to Omer’s inbox.',
  sentStatus: 'Message sent to Omer.',
  sentTitle: 'Message sent!',
  sentText: 'Thanks for writing. Omer reads every message and will get back to you soon.',
  defaultSubject: 'Message from Omer OS',
  errors: {
    missingFrom: 'Please enter your e-mail address, so Omer can reply.',
    invalidFrom: 'That e-mail address doesn’t look right.',
    missingMessage: 'Please write a message before sending.',
    unfinishedMessage: 'Please finish the sentence after “because”, so Omer knows what you need.',
  },
  sendError:
    'Your message couldn’t be sent. Check your connection and try again, or send it from your own e-mail app.',
};

/** The 404 blue screen. */
export const blueScreen: BlueScreen = {
  message:
    'A fatal exception 404 has occurred at 0028:C0FFEE in VXD PORTFOLIO(01) + 00000404. The page you were looking for has been moved, renamed, or never existed.',
  hints: [
    '* Press any key to return to the desktop.',
    '* Press CTRL+ALT+DEL to reboot the internet. You will lose any unsaved information in all applications.',
  ],
  prompt: 'Press any key to continue',
  returnLink: 'Return to the desktop',
};

/** The caption written across the picture Pixel Paint opens with. */
export const paintCaption = 'hi, recruiter!';

/**
 * The CV in the resume viewer. To use your real PDF, replace public/resume.pdf with it (same
 * name), or put it elsewhere in public/ and change `pdfPath`.
 */
export const resume: Resume = {
  headline: 'Senior Full Stack Developer · front-end oriented',
  contact:
    'omerceder@gmail.com · github.com/omerceder · linkedin.com/in/omer-ceder-34b866123 · Tel Aviv, Israel',
  experience: [
    {
      role: 'Senior Full Stack Developer',
      company: 'Guardio',
      period: '2026 – present',
      impact:
        'B2C Growth team: acquisition and retention features end to end with Product and Analytics, 2 to 3 production-ready tasks a day, about 2 experiments a week, and React Native work with the Mobile team.',
    },
    {
      role: 'Senior Front-End Developer',
      company: 'Truvid',
      period: '2024 – 2026',
      impact:
        'Led the core JavaScript video player: the Vertical Player, a video carousel and a rebrand redesign, with versions showing about 5–12% lift in internal experiments.',
    },
    {
      role: 'Full Stack Developer',
      company: 'Lusha',
      period: '2022 – 2024',
      impact:
        'Built a PHP Companies Directory on Lusha’s data via REST APIs, pricing and traffic logic, an ROI calculator and a sales script generator; reusable React components and Optimizely A/B tests across Lusha’s websites.',
    },
    {
      role: 'Full Stack Web Developer and Team Lead',
      company: 'Riskified',
      period: '2018 – 2022',
      impact:
        'Owned riskified.com and the company’s other websites as Marketing’s first full-time developer; promoted to Team Lead, recruited and managed a developer, and built sites with US-based senior management.',
    },
    {
      role: 'Full Stack Web Developer',
      company: 'Query Solutions',
      period: '2016 – 2017',
      impact:
        'Built client WordPress sites from scratch, including WooCommerce stores, and custom plugins, in PHP, SQL, Node.js and JavaScript.',
    },
    {
      role: 'Full Stack Developer',
      company: 'Treepodia',
      period: '2016 – 2017',
      impact: 'Website development and customer code integrations.',
    },
  ],
  projects: [
    {
      name: 'Omer OS',
      summary: 'this portfolio, a late-90s desktop in React 19, TypeScript, Vite and Tailwind CSS',
    },
    {
      name: 'MoveHQ',
      summary:
        'a move-management web app for a real family relocation, in Next.js, Zustand and Supabase on Vercel',
    },
  ],
  skills:
    'TypeScript · JavaScript · React · Next.js · Node.js · Python · PHP · SQL · REST APIs · Supabase · Postgres · Git · Vercel · Tailwind CSS · Vite · Optimizely · React Native · Claude Code · MCP · Cursor',
  education: EDUCATION,
  pdfPath: '/resume.pdf',
};

/** About Omer OS. */
export const aboutOs: AboutOs = {
  version: 'Version 2.0 (Build 2026.12)',
  copyright: 'Copyright © 2026 Omer Ceder',
  credits: [
    { label: 'Built with', value: 'React 19, TypeScript, Vite' },
    { label: 'Fonts', value: 'Pixelify Sans & VT323 (SIL Open Font License)' },
    { label: 'Pixel art', value: 'Icons drawn pixel by pixel for this site' },
    { label: 'Inspired by', value: 'the desktops of 1998–2001 (no affiliation)' },
  ],
  licensedTo: 'You, the visitor',
  memory: 'Physical memory available to Omer OS: 65,536 KB of curiosity',
};

/** My Computer's drives. */
export const computerItems: readonly ComputerItem[] = [
  {
    id: 'a',
    icon: 'fdd',
    label: '3½ Floppy (A:)',
    description: 'Removable disk. Holds 1.44 MB, about one résumé.',
  },
  {
    id: 'c',
    icon: 'hdd',
    label: 'Local Disk (C:)',
    description: 'Capacity: 640 MB. Used: 10+ years of projects. Free: always room to learn.',
  },
  {
    id: 'd',
    icon: 'cd',
    label: 'Portfolio (D:)',
    description: "Compact disc. Open it to launch Omer's homepage.",
    opens: 'browser',
  },
  {
    id: 'cp',
    icon: 'settings',
    label: 'Control Panel',
    description: 'Display and screen saver settings. Open it to preview the screen saver.',
    opens: 'screenSaver',
  },
  {
    id: 'ab',
    icon: 'info',
    label: 'About Omer OS',
    description: 'Version, credits and what this site is built with.',
    opens: 'about',
  },
];

/** The joke files in the Recycle Bin. */
export const recycledFiles: readonly RecycledFile[] = [
  { name: 'flash_intro.swf', icon: 'doc', location: 'C:\\Website', deleted: '12/31/1999' },
  {
    name: 'under_construction.gif',
    icon: 'image',
    location: 'C:\\Website\\images',
    deleted: '03/14/2001',
  },
  {
    name: 'table_layout_FINAL_v3.html',
    icon: 'doc',
    location: 'C:\\Website',
    deleted: '08/02/2002',
  },
  { name: 'guestbook.cgi', icon: 'doc', location: 'C:\\cgi-bin', deleted: '11/09/2003' },
  {
    name: 'portfolio_v1 (scrolling)',
    icon: 'folder',
    location: 'C:\\Projects',
    deleted: '12/10/2026',
  },
];

/** Shown once the Recycle Bin is emptied. */
export const emptyBinMessage = 'This folder is empty. Goodbye, flash_intro.swf.';

/** The Run dialog. */
export const runDialog = {
  prompt:
    'Type the name of a program, folder, document, or Internet resource, and Omer OS will open it for you.',
  /** Pre-filled, so pressing OK straight away finds the blue screen (an easter egg). */
  initialValue: 'http://home.omer-os.local/secret.html',
} as const;

/** Page tags and the no-JavaScript fallback, written into index.html at build time. */
export const seo: Seo = {
  description: `${profile.name} — Full Stack Developer, front-end oriented. TypeScript, React and the APIs behind them, presented as a late-90s desktop.`,
  shareDescription: 'Front-end oriented full stack developer. TypeScript + React.',
  siteUrl: 'https://omerceder.dev',
  shareImagePath: '/og-image.png',
  shareImageAlt:
    'The Omer OS desktop: a teal late-90s desktop with a browser open on Omer’s homepage.',
  role: 'Senior Full Stack Developer, front-end oriented',
  noscriptNote: 'This site is a little desktop that needs JavaScript. Yes, even in 1999.',
};

/** Headings and labels on the project cards and case-study pages. */
export const siteLabels: SiteLabels = {
  newBadge: 'NEW!',
  backToTop: 'Back to top ▲',
  project: { role: 'Role', result: 'Result', year: 'Year' },
  caseStudy: {
    breadcrumbHome: 'Home',
    breadcrumbProjects: 'My Projects',
    kicker: 'CASE STUDY',
    propertiesHeading: '~ Properties ~',
    linksHeading: '~ Links ~',
    timeline: 'Timeline',
    team: 'Team',
    type: 'Type',
    liveDemo: 'Live demo',
    sourceCode: 'Source code',
    backToProjects: 'Back to my projects',
  },
};
