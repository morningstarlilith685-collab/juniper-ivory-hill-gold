import { createFileRoute } from "@tanstack/react-router";
import { EpisodePage } from "@/components/veyloryth/episode-page";

const TITLE = "The Echo of the First Touch — Veyloryth";
const DESCRIPTION =
  "In this M/M interactive story episode, a charged encounter under moonlight tests the boundary between vulnerability and desire. Your choices determine whether the tension remains unspoken or ignites into something darker and more intimate.";

export const Route = createFileRoute("/stories/echo")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: EchoPage,
});

function EchoPage() {
  return (
    <EpisodePage
      kicker="M/M INTERACTIVE STORY"
      title="The Echo of the First Touch"
      night="Whispers at Veyloryth"
      image="/brand/rose-door.jpg"
      alt="A black-and-gold rose door at night, a thin line of light, the first charged threshold of Veyloryth."
      body={DESCRIPTION}
    />
  );
}
