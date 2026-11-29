/**
 * Weekly lesson spotlight for the homepage.
 * Keep claims plain: no dates, counts, or "every Monday" promises we cannot keep.
 * Update `latestModuleId` when a lesson ships; set `nextBacklogTitle` from lesson-backlog.md.
 */
export type LessonSpotlight = {
  latestModuleId: string
  latestTitle: string
  latestHref: string
  nextTitle: string
  nextBlurb: string
}

/** Manual spotlight — bump when merging a new Consensus/backlog lesson. */
export const lessonSpotlight: LessonSpotlight = {
  latestModuleId: "metagoofil-public-documents",
  latestTitle: "Metagoofil: Search a domain you operate for public documents, then hand the files to ExifTool",
  latestHref: "/modules/metagoofil-public-documents",
  nextTitle: "gau / waybackurls (not written yet)",
  nextBlurb:
    "Historical URLs from the Wayback Machine and Common Crawl are next in the writing queue. That lesson stays on addresses a public crawl already stored, and it stays off vulnerability scanning. There is no gau or waybackurls lesson on this site yet.",
}
