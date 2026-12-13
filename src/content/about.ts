/** Identifies a section by its markdown heading. */
export interface AboutSectionRef {
  section: string;
}

/** Index of the about page markdown file and the sections rendered on it. */
export interface AboutContent {
  file: string;
  claim: string;
  description: AboutSectionRef;
}

export const about: AboutContent = {
  file: "./about.md",
  claim: "about",
  description: { section: "intro" },
};
