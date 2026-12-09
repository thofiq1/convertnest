// AdSense ad unit slot IDs, one per placement on the site.
//
// How to turn an ad spot on: in AdSense, go to Ads > By ad unit, create a
// "Display ads" unit, copy its data-ad-slot number (digits only) and paste it
// below. An empty string means the spot renders nothing, so the page looks
// the same as before until a real ID is set.
//
// Auto ads (turned on in the AdSense dashboard) work without any of these,
// because the AdSense script is already loaded on every page in layout.tsx.
export const AD_SLOTS = {
  /** Tool pages: banner under the tool's title area. */
  toolTop: "",
  /** Tool pages: rectangle at the bottom, after related guides and tools. */
  toolBottom: "",
  /** Homepage: banner above the tools grid. */
  homeTop: "",
  /** Homepage: rectangle after the tools grid. */
  homeMiddle: "",
  /** Blog guides: unit after the article text, before the FAQ. */
  blogAfterArticle: "",
  /** Blog guides: unit at the end, after related guides. */
  blogEnd: "",
} as const;
