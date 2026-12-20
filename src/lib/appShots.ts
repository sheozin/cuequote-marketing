// App screens from the Demo Capture run (av-proposal scripts/capture-demo.mjs),
// retaken every Monday at the same storage paths, so pages show the current app.
// Arabic pages show the app in Arabic: the same run films social/ar/ with the
// app set to Arabic. Document screens (the client's proposal page, crew sheet,
// work order, budget sign-off) follow the document's language and exist only
// in English. resize=contain is required: with only a width, Supabase keeps
// the full height and crops a narrow middle strip.
const DOCUMENT_SCREENS = new Set(["client-proposal", "crew-sheet", "work-order", "planner-budget-share"]);

export const appShot = (id: string, width: number, locale: string) =>
  `https://rurazinghbfskuoeikwi.supabase.co/storage/v1/render/image/public/marketing-assets/social/${
    locale === "ar" && !DOCUMENT_SCREENS.has(id) ? "ar/" : ""
  }app-${id}.jpg?width=${width}&resize=contain&quality=75`;
