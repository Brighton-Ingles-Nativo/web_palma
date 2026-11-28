"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { Icon } from "@/components/icon";
import type { Advance } from "@/lib/data";

export function AdvanceGallery({ entries }: { entries: Advance[] }) {
  const [selected, setSelected] = useState(0);
  const captionId = useId();
  const current = entries[selected];
  if (!current) return null;

  function move(direction: number) {
    setSelected((value) => (value + direction + entries.length) % entries.length);
  }

  return (
    <div className="work-gallery" role="region" aria-label={"Fotografías de obra de " + current.project}>
      <figure className="work-gallery__figure">
        <div className="work-gallery__image">
          <Image key={current.image} src={current.image} alt={current.imageAlt} fill sizes="(max-width: 800px) 100vw, 64vw" aria-describedby={captionId} />
        </div>
        <figcaption id={captionId} className="work-gallery__caption" aria-live="polite" aria-atomic="true">
          <span>{current.activity}</span>
          <h3>{current.title}</h3>
          <p>{current.description}</p>
        </figcaption>
      </figure>
      <div className="work-gallery__navigation">
        <span aria-live="polite">Fotografía {selected + 1} de {entries.length}</span>
        <div>
          <button type="button" onClick={() => move(-1)} aria-label={"Fotografía anterior de " + current.project}><Icon name="arrow-right" /></button>
          <button type="button" onClick={() => move(1)} aria-label={"Siguiente fotografía de " + current.project}><Icon name="arrow-right" /></button>
        </div>
      </div>
      <div className="work-gallery__thumbnails" aria-label="Elegir fotografía">
        {entries.map((entry, index) => (
          <button key={entry.image} type="button" aria-label={"Ver " + entry.title} aria-pressed={selected === index} onClick={() => setSelected(index)}>
            <Image src={entry.image} alt="" fill sizes="120px" />
          </button>
        ))}
      </div>
    </div>
  );
}
