export interface Profile {
  /** Your full name. The page title, share tags, search data and résumé file name use it. */
  name: string;
  /** Short job title for the page title and search engines ("Full Stack Developer"). */
  jobTitle: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  /** This site's own source code. */
  sourceUrl: string;
  /** Formspree form that receives Omer Mail messages. Public by design (it ships in the page). */
  formspreeFormId: string;
}

/** The OS's own branding: Start-menu banner, splash, About dialog. */
export interface OsBrand {
  /** Bold part of the name ("Omer"). */
  owner: string;
  product: string;
  edition: string;
  /** The browser's full name ("StarSurfer Navigator"): title bar and Start menu. */
  browserName: string;
  /** Its short name: desktop icon and taskbar button. */
  browserShortName: string;
  /** The mail app's name, in its window, the Start menu, the taskbar and the Run dialog. */
  mailName: string;
  /** The logo box on the boot screen: vendor on top, product under it. */
  biosVendor: string;
  biosName: string;
}

/**
 * A picture in public/ (e.g. `/images/me.jpg` for public/images/me.jpg) or a full https address.
 * The frame it sits in sets its size; the picture is cropped to fill it.
 */
export interface Picture {
  src: string;
  /** What the picture shows, for screen readers and when it fails to load. */
  alt: string;
}

/** A case-study screenshot. Without `src` it shows as a grey placeholder captioned `caption`. */
export interface GalleryImage {
  caption: string;
  src?: string;
}

export interface CaseStudyResult {
  value: string;
  label: string;
}

/** The long write-up behind "Case study »". */
export interface CaseStudy {
  timeline: string;
  team: string;
  type: string;
  problem: string;
  built: readonly string[];
  highlight: string;
  snippetFile: string;
  snippet: string;
  results: readonly CaseStudyResult[];
  learned: string;
  gallery: readonly GalleryImage[];
}

/** A portfolio project: a homepage card and, optionally, a case study. */
export interface Project {
  /** URL-safe id: the case study lives at /projects/<slug>. */
  slug: string;
  name: string;
  /** One sentence for the small cards. */
  tagline: string;
  /** Two sentences for the featured card. */
  description: string;
  role: string;
  result: string;
  year: string;
  stack: readonly string[];
  /** Missing until Omer adds one; the card then points back at the projects section. */
  demoUrl?: string;
  /** Left out for a private codebase: the card then has no source link. */
  sourceUrl?: string;
  /** Shown on the featured card and at the top of the case study; a placeholder until set. */
  screenshot?: Picture;
  caseStudy?: CaseStudy;
}

/** Sections of the homepage, in page order. Each one is `#hp-<id>`. */
export type HomeSectionId = 'about' | 'projects' | 'skills' | 'experience' | 'guestbook' | 'links';

export interface HomeSection {
  id: HomeSectionId;
  heading: string;
  /** Label on the bookmark bar and the "Navigate" box. */
  navLabel: string;
}

export type MarqueeTone = 'yellow' | 'lime' | 'cyan';

export interface MarqueeItem {
  text: string;
  tone: MarqueeTone;
}

export type ChangeKind = 'Added' | 'Improved' | 'Fixed';

/** A course or degree, newest first: the homepage's Experience section and the résumé. */
export interface Education {
  degree: string;
  institution: string;
  year: string;
}

export interface ExperienceEntry {
  version: string;
  isCurrent: boolean;
  role: string;
  company: string;
  period: string;
  changes: readonly { kind: ChangeKind; text: string }[];
}

/** 88×31-style footer badges; `look` picks the colours. */
export type BadgeLook = 'navy' | 'black' | 'white' | 'maroon' | 'lime' | 'grey' | 'coral';

export interface Badge {
  lines: readonly [string, string];
  look: BadgeLook;
  /** Makes the badge a link: an address on this site, e.g. a case study. */
  href?: string;
}

export interface CoolLink {
  label: string;
  /** A web page (opens in a new tab), or the resume viewer. */
  destination: { kind: 'web'; href: string } | { kind: 'resume' };
  note?: string;
}

/** All the copy of the GeoCities homepage. */
export interface Homepage {
  pageTitle: string;
  marquee: readonly MarqueeItem[];
  welcome: string;
  title: string;
  tagline: string;
  underConstruction: string;
  lastUpdated: string;
  navigateHeading: string;
  resumeNavLabel: string;
  status: string;
  sections: readonly HomeSection[];
  about: {
    /** Omer's photo; a grey placeholder labelled `photoLabel` until set. */
    photo?: Picture;
    photoLabel: string;
    photoCaption: string;
    greeting: string;
    greetingRest: string;
    paragraphs: readonly string[];
    facts: readonly { label: string; value: string }[];
    availabilityLabel: string;
    availability: string;
    resumeButton: string;
    githubButton: string;
    linkedinButton: string;
    mailButton: string;
  };
  projects: {
    featuredLabel: string;
    screenshotLabel: string;
    /** Placeholder caption at the top of a case study with no screenshot. */
    caseStudyScreenshotLabel: string;
    moreLink: string;
  };
  skills: {
    dailyHeading: string;
    daily: readonly string[];
    comfortableHeading: string;
    comfortable: readonly string[];
  };
  experience: readonly ExperienceEntry[];
  education: readonly Education[];
  guestbook: { invitation: string; button: string; emailIntro: string };
  coolLinks: readonly CoolLink[];
  webring: {
    name: string;
    /** "This site is a proud member of the", before the name. */
    intro: string;
    /** Made-up addresses: they end on the blue screen. */
    links: readonly { label: string; href: string }[];
  };
  badges: readonly Badge[];
  visitorCount: number;
  visitorLabel: string;
  credit: string;
  bestViewed: string;
}

/** VGA text colours on the BIOS screen. */
export type BiosTone = 'grey' | 'white' | 'yellow' | 'cyan' | 'green';

export interface BiosSegment {
  text: string;
  tone?: BiosTone;
}

/** One line of the BIOS boot screen, built from coloured segments. */
export type BiosLine = readonly BiosSegment[];

export interface BootScreen {
  /** The static header, before the self-test lines. */
  header: readonly BiosLine[];
  /** Lines that appear one after another. */
  selfTest: readonly BiosLine[];
  /** The last line, with a blinking cursor. */
  starting: string;
}

/** Omer Mail's copy. */
export interface MailCopy {
  placeholders: { from: string; subject: string; message: string };
  /** Opening lines already in the message box, so visitors only have to finish the sentence. */
  starterMessage: string;
  readyStatus: string;
  sentStatus: string;
  sentTitle: string;
  sentText: string;
  /** Subject used when the visitor leaves it empty. */
  defaultSubject: string;
  errors: {
    missingFrom: string;
    invalidFrom: string;
    missingMessage: string;
    /** The starter message sent as it is, with nothing added. */
    unfinishedMessage: string;
  };
  /** The "couldn't send" dialog. */
  sendError: string;
}

/** The 404 blue screen. Its heading is the OS name in capitals. */
export interface BlueScreen {
  message: string;
  hints: readonly string[];
  prompt: string;
  returnLink: string;
}

export interface ResumeJob {
  role: string;
  company: string;
  period: string;
  impact: string;
}

/** The CV shown in the resume viewer. */
export interface Resume {
  headline: string;
  /** Contact line under the name. */
  contact: string;
  experience: readonly ResumeJob[];
  projects: readonly { name: string; summary: string }[];
  skills: string;
  education: readonly Education[];
  /**
   * The PDF behind every "resume" download and link: a file in public/, written from the site
   * root (`/resume.pdf` is public/resume.pdf).
   */
  pdfPath: string;
}

/** The About Omer OS dialog. */
export interface AboutOs {
  version: string;
  copyright: string;
  credits: readonly { label: string; value: string }[];
  licensedTo: string;
  memory: string;
}

export type DriveIcon = 'fdd' | 'hdd' | 'cd' | 'settings' | 'info';

/** An item in My Computer; `opens` launches that app on double-click. */
export interface ComputerItem {
  id: string;
  icon: DriveIcon;
  label: string;
  description: string;
  /** What opening it does: an app, or `screenSaver` (the Control Panel's only setting). */
  opens?: 'browser' | 'about' | 'screenSaver';
}

export interface RecycledFile {
  name: string;
  icon: 'doc' | 'image' | 'folder';
  location: string;
  deleted: string;
}

/** What search engines, link previews and visitors without JavaScript see (index.html). */
export interface Seo {
  description: string;
  /** Shorter text for link previews. */
  shareDescription: string;
  /** The live site's address, no trailing slash. Link previews need it to find the image. */
  siteUrl: string;
  /** In public/, 1200×630. */
  shareImagePath: string;
  shareImageAlt: string;
  /** One line under the name in the no-JavaScript fallback. */
  role: string;
  /** The no-JavaScript fallback's closing line. */
  noscriptNote: string;
}

/** Headings and labels on the homepage's project cards and the case-study pages. */
export interface SiteLabels {
  newBadge: string;
  backToTop: string;
  project: { role: string; result: string; year: string };
  caseStudy: {
    breadcrumbHome: string;
    breadcrumbProjects: string;
    /** Before the case study's number: "★ CASE STUDY 01 ★". */
    kicker: string;
    propertiesHeading: string;
    linksHeading: string;
    timeline: string;
    team: string;
    type: string;
    liveDemo: string;
    sourceCode: string;
    backToProjects: string;
  };
}
