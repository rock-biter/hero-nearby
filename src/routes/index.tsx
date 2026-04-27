import { createFileRoute } from "@tanstack/react-router";
import { Suspense } from "react";
import { DinoGame } from "@/components/game/DinoGame";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    seo({
      title: "Hero Nearby",
      description: "Hero Nearby — il videogioco",
      canonical: "/",
    }),
  component: IndexPage,
});

function IndexPage() {
  return (
    <main id="main-content" className="relative h-dvh overflow-hidden">
      <Suspense fallback={null}>
        <DinoGame fullscreen locale="it" />
      </Suspense>
    </main>
  );
}
