"use client";

import Image from "next/image";
import { useState } from "react";
import { siteBasePath } from "@/data/site";
import { Arrow } from "./SiteShell";

const sketches = [
  { image: "robot", label: "Bras robotisé", alt: "Dessin technique d’un bras articulé équipé d’une pince." },
  { image: "avion", label: "Aéronef léger", alt: "Vue en perspective d’un avion à hélice, capot moteur soulevé." },
  { image: "camera", label: "Vision industrielle", alt: "Vue éclatée de l’objectif d’une caméra industrielle." },
];

export function Sketchbook() {
  const [index, setIndex] = useState(0);
  function step(delta: number) {
    setIndex((previous) => (previous + delta + sketches.length) % sketches.length);
  }

  return (
    <figure className="sketchbook" aria-label="Carnet de dessins techniques">
      <div className="drawing">
        <i className="cross" /><i className="cross" /><i className="cross" /><i className="cross" />
        {sketches.map(({ image, alt }, i) => (
          <Image
            key={image} src={`${siteBasePath}/images/${image}.webp`} alt={alt}
            width={1536} height={1024} unoptimized priority={i === 0}
            aria-hidden={i !== index} className={i === index ? "visible" : ""}
          />
        ))}
      </div>
      <figcaption>
        <span className="figure-label mono" aria-live="polite" aria-atomic="true">
          <b>Fig. 0{index + 1}</b> {sketches[index].label}
        </span>
        <div className="figure-controls">
          <button type="button" onClick={() => step(-1)} aria-label="Dessin précédent"><Arrow direction="left" /></button>
          <button type="button" onClick={() => step(1)} aria-label="Dessin suivant"><Arrow direction="right" /></button>
        </div>
      </figcaption>
    </figure>
  );
}
