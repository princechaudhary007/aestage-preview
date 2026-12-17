import { useState } from "react";
import { createRoot } from "react-dom/client";
import { ImageStreamHero } from "@/components/ui/image-stream-hero";
import "./barber.css";

const images = [
  "1585747860715-2ba37e788b70", "1503951914875-452162b0f3f1",
  "1621605815971-fbc98d665033", "1599351431202-1e0f0137899a",
  "1567894340315-735d7c361db0",
].map(id => ({ src: `assets/unsplash-${id}.webp` }));

function StudioHero() {
  const [paused, setPaused] = useState(false);
  return (
    <ImageStreamHero images={images} cards={10} speed={24} axis={54}
      className={`h-[clamp(310px,42vw,740px)] w-full ${paused ? "stream-paused" : ""}`}>
      <div className="relative flex h-full flex-col items-center justify-between text-center">
        <div>
          <p className="eyebrow">Baluwatar, Kathmandu</p>
          <h1>Barber Studio</h1>
        </div>
        <button type="button" className="text-xs underline underline-offset-4 motion-reduce:hidden"
          onClick={() => setPaused(!paused)}>{paused ? "Play images" : "Pause images"}</button>
      </div>
    </ImageStreamHero>
  );
}

const hero = document.getElementById("studio-hero")!;
createRoot(hero).render(<StudioHero />);
