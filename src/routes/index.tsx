import { createFileRoute } from "@tanstack/react-router";
import { StoryApp } from "@/components/veyloryth/app";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <StoryApp />;
}
