const ROOT_URL =
  process.env.NEXT_PUBLIC_URL ||
  (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`) ||
  "http://localhost:3000";

/**
 * MiniApp configuration object. Must follow the mini app manifest specification.
 *
 * @see {@link https://docs.base.org/mini-apps/features/manifest}
 */
export const minikitConfig = {
  accountAssociation: {
    header: "eyJmaWQiOjM0MDY3OCwidHlwZSI6ImN1c3RvZHkiLCJrZXkiOiIweDk0MGY2Njg5ZDJFNTMxZTI5MkQwOWU0YjZjNmY1RTc1NUE5NDhEMDAifQ",
    payload: "eyJkb21haW4iOiJ3b3Jrc2hvcHMtcG9sYW5kLnZlcmNlbC5hcHAifQ",
    signature: "MHgzYWNhNmViYTJjZDczOWNiNWRhNDY0NDBkNTE5Mjk3YjY5YjA0YWNkZTg5NDZkM2I4OTAyOTQ5ZTRkMGYzNDQ0MDBiZDliZjAxNDNkMTFkNjY4YTFjZjJkZWRiM2YwNzMyNTM4OGQ3MTFjMmFmZDZlZjYyNWY1NWZjOTM3ZTE3YTFi",
  },
  baseBuilder: {
    ownerAddress: "",
  },
  miniapp: {
    version: "1",
    name: "WorkshopsPoland",
    subtitle: "",
    description: "",
    screenshotUrls: [],
    iconUrl: `${ROOT_URL}/icon.png`,
    splashImageUrl: `${ROOT_URL}/splash.png`,
    splashBackgroundColor: "#000000",
    homeUrl: ROOT_URL,
    webhookUrl: `${ROOT_URL}/api/webhook`,
    primaryCategory: "utility",
    tags: ["example"],
    heroImageUrl: `${ROOT_URL}/hero.png`,
    tagline: "",
    ogTitle: "",
    ogDescription: "",
    ogImageUrl: `${ROOT_URL}/hero.png`,
  },
} as const;
