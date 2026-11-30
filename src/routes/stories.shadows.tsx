import { createFileRoute } from "@tanstack/react-router";
import { EpisodePage } from "@/components/veyloryth/episode-page";

const TITLE = "Shadows That Remember — Veyloryth";
const DESCRIPTION =
  "A supernatural temptation unfolds in a luxurious, shadowed space. One man offers devotion; the other offers surrender. Every decision leaves an echo that reshapes the relationship.";

export const Route = createFileRoute("/stories/shadows")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: ShadowsPage,
});

function ShadowsPage() {
  return (
    <EpisodePage
      kicker="DARK ROMANCE · BRANCHING STORY"
      title="Shadows That Remember"
      night="The Vanishing Road"
      image="/brand/vista-night.png"
      alt="A moonlit gothic landscape, dark water and gold light, two figures suggested by distance rather than a portrait."
      body={DESCRIPTION}
    />
  );
}
