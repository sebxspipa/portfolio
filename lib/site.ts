/** Site-wide links and copy — replace placeholder email with your real address */
export const SITE = {
  name: "Sebastian Pinto",
  title: "Junior data analyst",
  linkedIn: "https://www.linkedin.com/in/sebastianpipa",
  github: "https://github.com/sebxspipa",
  /** Served from /public — keep filename in sync if you replace the file */
  cvPath: "/SEBASTIAN_PINTO_CV_US.pdf",
  /** Shown in contact panel + mailto */
  email: "sebxspipa@gmail.com",
  location: "Miami · remote · hybrid US",
  /**
   * When you ship a public SQL + Power BI (or similar) project, set `liveUrl` and/or `repoUrl`.
   * Until then the work panel still links to your GitHub profile as the proof placeholder.
   */
  publicProof: {
    repoUrl: "https://github.com/sebxspipa",
    liveUrl: null as string | null,
  },
  /**
   * Internship scale — update to match what you can defend in interviews (no confidential data).
   */
  internshipMetrics: {
    dataSources: 4,
    dashboards: 3,
    stakeholderTeams: 2,
  },
} as const;
