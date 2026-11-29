import { useEffect, useState } from "react";
import { publicUrl } from "@/lib/story/media";
import type { DoorId } from "@/lib/story/types";

const SRC: Record<DoorId, string> = {
  garden: "/doors/garden.mp4",
  beast: "/doors/beast.mp4",
};

const TITLE: Record<DoorId, string> = {
  garden: "THE GARDEN DOOR",
  beast: "THE BEAST DOOR",
};

export function DoorFilm({ id, autoPlay = false }: { id: DoorId; autoPlay?: boolean }) {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <figure className="mt-6 border border-gold/40 bg-ink">
      <video
        key={id}
        src={publicUrl(SRC[id])}
        controls
        playsInline
        preload="metadata"
        autoPlay={autoPlay && !reduce}
        muted
        className="block w-full bg-ink"
      />
      <figcaption className="px-4 py-3 text-center font-display text-xs tracking-widest text-gold">
        {TITLE[id]}
      </figcaption>
    </figure>
  );
}
