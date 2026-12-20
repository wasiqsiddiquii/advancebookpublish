export type NavItem = { label: string; href: string; children?: NavItem[] };

export type Social = { platform: string; url: string };

export type Settings = {
  siteName: string;
  tagline: string;
  logo: string;
  logoLight: string;
  logoHeight: number;
  defaultTheme: "dark" | "light";
  showThemeToggle: boolean;
  favicon: string;
  announcement: { enabled: boolean; badge: string; text: string; linkText: string; linkHref: string };
  headerCta: { label: string; href: string };
  footerAbout: string;
  copyright: string;
  socials: Social[];
  footerMarqueeText: string;
};

export type Contact = {
  emails: string[];
  phones: string[];
  address: string;
  hours: string;
  mapQuery: string;
};

export type PageSeo = { title: string; description: string };

export type Seo = {
  titleTemplate: string;
  defaultTitle: string;
  description: string;
  keywords: string;
  ogImage: string;
  googleVerification: string;
  bingVerification: string;
  gaId: string;
  gtmId: string;
  indexing: boolean;
  headScripts: string;
  pages: Record<string, PageSeo>;
};

export type Stat = { value: number; suffix: string; label: string };
export type Step = { title: string; text: string; icon?: string };
export type Feature = { title: string; text: string; icon?: string };

export type Home = {
  hero: {
    eyebrow: string;
    title: string;
    highlight: string;
    subtitle: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    badges: string[];
    floatingCards: { title: string; text: string }[];
  };
  brandsHeading: string;
  servicesHeading: { eyebrow: string; title: string; text: string };
  stats: Stat[];
  statsHeading: { title: string; text: string };
  why: { eyebrow: string; title: string; text: string; items: Feature[] };
  process: { eyebrow: string; title: string; steps: Step[] };
  authorsHeading: { eyebrow: string; title: string; text: string };
  portfolioHeading: { eyebrow: string; title: string; text: string };
  testimonialsHeading: { eyebrow: string; title: string; text: string };
  faqHeading: { eyebrow: string; title: string; text: string };
  cta: { title: string; text: string; button: string; href: string };
  flow: { enabled: boolean; eyebrow: string; title: string; text: string; hubLabel: string; hubSub: string; inputs: Feature[]; outputs: Feature[] };
};

export type Service = {
  slug: string;
  title: string;
  category: "main" | "fiction";
  icon: string;
  short: string;
  heroTitle: string;
  heroSubtitle: string;
  intro: string;
  features: Feature[];
  process: Step[];
  benefits: string[];
  image: string;
  seoTitle: string;
  seoDescription: string;
  published: boolean;
};

export type Author = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  book: string;
  url: string;
  image: string;
  published: boolean;
};

export type PortfolioItem = {
  id: string;
  name: string;
  title: string;
  category: string;
  url: string;
  image: string;
  description: string;
  tags: string[];
  published: boolean;
};

export type Testimonial = { id: string; name: string; role: string; text: string; rating: number; avatar: string; published: boolean };
export type Faq = { id: string; question: string; answer: string; published: boolean };
export type Brand = { id: string; name: string; icon: string; image: string; style: string };

export type BookPage = { title: string; text: string; image: string };

export type SampleBook = {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  genre: string;
  description: string;
  coverImage: string;
  coverColor: string;
  backText: string;
  pages: BookPage[];
  published: boolean;
};

export type LegalPage = { title: string; updated: string; body: string };

export type About = {
  title: string;
  subtitle: string;
  body: string;
  mission: string;
  vision: string;
  values: Feature[];
};

export type Chatbot = {
  enabled: boolean;
  name: string;
  greetings: string[];
  quickReplies: string[];
  instructions: string;
  offTopicReply: string;
};

export type Content = {
  settings: Settings;
  nav: NavItem[];
  contact: Contact;
  seo: Seo;
  home: Home;
  services: Service[];
  authors: Author[];
  portfolio: PortfolioItem[];
  testimonials: Testimonial[];
  faqs: Faq[];
  brands: Brand[];
  sampleBooks: SampleBook[];
  about: About;
  legal: { privacy: LegalPage; terms: LegalPage };
  chatbot: Chatbot;
};

export type Lead = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  source: string;
  read: boolean;
};
