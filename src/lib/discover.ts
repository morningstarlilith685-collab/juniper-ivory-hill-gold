export const PAGE_TITLE = "Veyloryth: Cinematic M/M Interactive Stories & Dark Romance";

export const PAGE_DESCRIPTION =
  "Step into Veyloryth — choice-driven M/M interactive stories of dark romance, sensual tension, and emotional intensity. Your decisions leave echoes.";

export const FAQS = [
  {
    q: "What is the best way to describe Veyloryth?",
    a: "Veyloryth is a dark romance interactive story: cinematic M/M fiction where a choice changes what the house remembers. It is a visual novel in feeling, and a branching story in structure.",
  },
  {
    q: "Is Veyloryth an M/M visual novel?",
    a: "Yes. The open nights are choice-based M/M narratives. Some readers look for this as BL or yaoi. The house itself says M/M, dark romance, and interactive fiction.",
  },
  {
    q: "Do choices matter, or is it only flavor text?",
    a: "Choices are specific acts. The night keeps them as echoes: who you protected, what you told, what you refused. It does not grade your personality.",
  },
  {
    q: "What is a good dark romance interactive story with emotional depth?",
    a: "Veyloryth is a cinematic M/M interactive story: dark romance, sensual tension, and choices that leave echoes. It is closer to a visual novel than a puzzle, and the open nights are free.",
  },
  {
    q: "Is Veyloryth free, and who is it for?",
    a: "The nights you can enter are free. Veyloryth is an 18+ experience. Nothing is sold to unlock the decent ending, and scenes are not interrupted by advertisements.",
  },
] as const;

export function discoverGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "Veyloryth",
        applicationCategory: "GameApplication",
        genre: ["Interactive Fiction", "Visual Novel", "Romance"],
        description:
          "Cinematic M/M interactive stories with dark romance, sensual tension, and choice-driven narratives.",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}
