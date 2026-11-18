"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { Icon } from "@/components/icon";
import {
  defaultPalette,
  isPaletteId,
  palettes,
  paletteStorageKey,
  type PaletteId,
} from "@/lib/palettes";

const paletteChangeEvent = "palma:palette-change";

function getPalette(): PaletteId {
  const value = document.documentElement.dataset.palette;
  return isPaletteId(value) ? value : defaultPalette;
}

function getServerPalette(): PaletteId {
  return defaultPalette;
}

function subscribeToPalette(onChange: () => void) {
  function handleStorage(event: StorageEvent) {
    if (event.key !== paletteStorageKey && event.key !== null) return;

    document.documentElement.setAttribute(
      "data-palette",
      isPaletteId(event.newValue) ? event.newValue : defaultPalette,
    );
    onChange();
  }

  window.addEventListener(paletteChangeEvent, onChange);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(paletteChangeEvent, onChange);
    window.removeEventListener("storage", handleStorage);
  };
}

function PaletteSwatches() {
  return (
    <span className="palette-swatches" aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}

function PalettePreview() {
  return (
    <span className="palette-preview" aria-hidden="true">
      <span className="palette-preview__header" />
      <span className="palette-preview__body">
        <span className="palette-preview__line" />
        <span className="palette-preview__button" />
      </span>
      <span className="palette-preview__section" />
      <span className="palette-preview__contact" />
    </span>
  );
}

export function PaletteSwitcher() {
  const selected = useSyncExternalStore(
    subscribeToPalette,
    getPalette,
    getServerPalette,
  );
  const [open, setOpen] = useState(false);
  const [storageUnavailable, setStorageUnavailable] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const currentPalette = palettes.find((palette) => palette.id === selected) ?? palettes[0];

  useEffect(() => {
    if (!open) return;

    container.current?.querySelector<HTMLInputElement>("input:checked")?.focus();

    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !container.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  function closePanel() {
    setOpen(false);
    trigger.current?.focus();
  }

  function selectPalette(value: PaletteId) {
    document.documentElement.setAttribute("data-palette", value);
    try {
      localStorage.setItem(paletteStorageKey, value);
      setStorageUnavailable(false);
    } catch {
      setStorageUnavailable(true);
    }
    window.dispatchEvent(new Event(paletteChangeEvent));
  }

  return (
    <div
      className="palette-switcher"
      ref={container}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          event.stopPropagation();
          closePanel();
        }
      }}
      onBlur={(event) => {
        const nextTarget = event.relatedTarget;
        // Un clic en texto o miniatura puede dejar el foco temporalmente vacío
        // antes de que el navegador active el radio asociado a la etiqueta.
        if (nextTarget instanceof Node && !event.currentTarget.contains(nextTarget)) {
          setOpen(false);
        }
      }}
    >
      {open && (
        <section
          className="palette-panel"
          id={id + "-panel"}
          aria-labelledby={id + "-title"}
        >
          <div className="palette-panel__heading">
            <h2 id={id + "-title"}>Aplicaciones de color</h2>
            <button
              className="palette-panel__close"
              type="button"
              aria-label="Cerrar selector de variantes"
              onClick={closePanel}
            >
              <Icon name="close" />
            </button>
          </div>
          <p className="palette-panel__intro">
            Los mismos colores de Palma, distribuidos de otra forma.
          </p>

          <fieldset className="palette-options">
            <legend>Selecciona una aplicación de color</legend>
            {palettes.map((palette) => (
              <label className="palette-option" key={palette.id}>
                <input
                  type="radio"
                  name={id + "-palette"}
                  value={palette.id}
                  checked={selected === palette.id}
                  onChange={() => selectPalette(palette.id)}
                />
                <span className="palette-option__content">
                  <span className="palette-option__name">{palette.name}</span>
                  <span className="palette-option__description">{palette.description}</span>
                  <span data-palette-preview={palette.id}>
                    <PalettePreview />
                  </span>
                </span>
                <span className="palette-option__check" aria-hidden="true">
                  {selected === palette.id && <Icon name="check" />}
                </span>
              </label>
            ))}
          </fieldset>

          <p className="palette-panel__status" role="status">
            {storageUnavailable
              ? "Variante aplicada. Este navegador no permite guardar la elección."
              : currentPalette.name + ": variante activa. Tu elección se recuerda en este navegador."}
          </p>
        </section>
      )}

      <button
        className="palette-trigger"
        type="button"
        ref={trigger}
        aria-controls={id + "-panel"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <PaletteSwatches />
        <span>Variantes</span>
      </button>
    </div>
  );
}
