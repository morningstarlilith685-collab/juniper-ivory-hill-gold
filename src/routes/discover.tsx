import { createFileRoute } from "@tanstack/react-router";
import { Landing } from "@/components/veyloryth/landing";
import { PAGE_DESCRIPTION, PAGE_TITLE } from "@/lib/discover";

export const Route = createFileRoute("/discover")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
    ],
  }),
  component: Discover,
});

function Discover() {
  return <Landing />;
}
