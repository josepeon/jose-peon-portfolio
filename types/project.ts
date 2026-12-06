export interface CaseStudyImage {
  src: string;
  alt: string;
  caption?: string;
}

/**
 * Long-form write-up shown below the first screen of a project page.
 * The first screen stays a fixed, non-scrolling layout; the case study is
 * where the detail goes, so the overview never has to overflow.
 */
export interface CaseStudy {
  problem: string;
  role: string;
  design: string[];
  engineering: string[];
  outcome: string[];
  images: CaseStudyImage[];
  links?: { label: string; url: string }[];
}

export interface Project {
  id: string;
  title: string;
  /**
   * First-screen overview. Keep it to about 60 words (45 for the digital
   * twin, whose column is narrower) so it never overflows the viewport.
   * Put everything else in `caseStudy`.
   */
  description: string;
  technologies: string[];
  liveUrl?: string;
  embedUrl?: string;
  /**
   * Looping screen recording shown in the embed frame, for live sites that
   * refuse to be iframed (Shopify sends X-Frame-Options: DENY).
   */
  embedVideo?: { src: string; poster?: string };
  splineScene?: string;
  digitalTwin?: boolean;
  sampleGifs?: { src: string; label: string }[];
  handle: string;
  /** Shown as ROLE on the project page: what Jose did, design and engineering. */
  topLeftText: string[];
  bottomLeftText: string;
  year: string;
  /** Repo creation date, "Mon YYYY". Shown top-right; falls back to year. */
  created?: string;
  slug: string;
  /** When true, omit from the home page list but keep /projects/<slug> reachable. */
  hideFromHome?: boolean;
  caseStudy?: CaseStudy;
}
