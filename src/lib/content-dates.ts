import { guides } from "./guides";
import { occasionSlugs } from "./occasions";

// Editorial dates, changed only when the visible content/flow changes.
// Never use request/build time to make unchanged pages appear freshly edited.
const modified = new Map<string, string>([
  ["/", "2026-12-08"],
  ["/guides", "2026-11-16"],
  ["/create", "2026-11-30"],
  ["/pricing", "2026-11-30"],
  ["/help", "2026-11-30"],
  ["/occasions", "2026-11-23"],
  ...occasionSlugs.map(slug => [`/occasions/${slug}`, "2026-11-24"] as [string, string]),
  ...["birthday", "christmas", "anniversary", "memorial", "new-year"].map(slug => [`/occasions/${slug}`, "2026-11-25"] as [string, string]),
  ...["birthday", "christmas", "christmas-eve", "anniversary", "memorial"].map(slug => [`/occasions/${slug}`, "2026-11-30"] as [string, string]),
  ["/occasions/christmas", "2026-12-03"],
  ["/occasions/christmas-eve", "2026-12-08"],
  ["/occasions/new-year", "2026-12-08"],
  ["/policies/terms", "2026-11-16"],
  ["/policies/privacy", "2026-12-08"],
  ...guides.map(guide => [`/guides/${guide.slug}`, guide.updatedOn || guide.publishedOn] as [string, string]),
]);

export const contentModifiedOn = (path: string) => modified.get(path);
export const formatContentDate = (date: string) => new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
}).format(new Date(date + "T00:00:00Z"));
