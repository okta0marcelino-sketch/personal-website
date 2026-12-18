export const lestariApps = [
  {
    title: "isqris",
    description: "Detects incoming QRIS payments so users can tell when money arrives.",
    tags: ["Kotlin", "Kotlin Multiplatform", "QRIS"]
  },
  {
    title: "itswallet",
    description: "Tracks income and expenses. The AI feature activates when spending exceeds the daily limit.",
    tags: ["Kotlin", "Kotlin Multiplatform", "AI"]
  },
].map(app => ({ ...app, company: "Lestari Informatika" }));
