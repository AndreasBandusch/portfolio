export type LangCode = 'de' | 'en';

export interface ContentBlock {
  h: string;
  mail?: string;
  mailAfter?: boolean;
  /** Alle Zeilen in einem Absatz mit Zeilenumbrüchen (Adresse, Kontaktdaten) statt je ein Absatz. */
  compact?: boolean;
  /** Wortlaut innerhalb der Zeilen, der als Link zum Kontaktformular (/#kontakt) dargestellt wird. */
  formLink?: string;
  lines: string[];
}

export interface ContactRow {
  k: string;
  v: string;
  href?: string;
}

export interface Fact {
  k: string;
  v: string;
}

export interface Skill {
  name: string;
  /** Index in skillGroupTitles (Karte im Technologien-Abschnitt). */
  group: number;
}

export interface SubjectOption {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  title: string;
  year: string;
  image: string;
  imageAlt: string;
  tags: string[];
  desc: string;
  liveUrl: string;
  codeUrl: string;
}

export interface Language {
  navHome: string;
  navWork: string;
  navAbout: string;
  navSkills: string;
  navContact: string;
  navImprint: string;
  navPrivacy: string;

  kicker: string;
  heroTitle: string;
  heroText: string;
  /** Wort aus heroTitle, das mit Marker hervorgehoben wird. */
  heroAccent: string;
  ctaPrimary: string;

  workTitle: string;
  workMeta: string;

  aboutTitle: string;
  about1: string;
  about2: string;
  aboutPortraitAlt: string;
  aboutWorkAlt: string;
  closeLabel: string;

  skillsTitle: string;
  skillGroupTitles: string[];

  contactTitle: string;
  /** Wort aus contactTitle, das in Akzentfarbe steht. */
  contactAccent: string;
  contactText: string;

  formLead: string;
  fName: string;
  fMail: string;
  fSubject: string;
  fSubjectHint: string;
  fMsg: string;
  fSend: string;
  fPrivacy: string;
  subjectOptions: SubjectOption[];
  formSuccess: string;
  formError: string;

  availBadge: string;

  copyright: string;
  footerNote: string;
  linkLive: string;
  linkCode: string;
  legalKicker: string;
  backHome: string;

  privacyTitle: string;
  privacyNote: string;
  privacyBlocks: ContentBlock[];

  imprintTitle: string;
  imprintNote: string;
  imprintBlocks: ContentBlock[];

  contactRows: ContactRow[];
  facts: Fact[];
  aboutFacts: Fact[];
  skills: Skill[];
  projects: Project[];
}
