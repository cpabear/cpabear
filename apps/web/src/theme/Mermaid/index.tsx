import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import ErrorBoundary from "@docusaurus/ErrorBoundary";
import { ErrorBoundaryErrorMessageFallback } from "@docusaurus/theme-common";
import type { Props } from "@theme/Mermaid";
import {
  MermaidContainerClassName,
  useMermaidRenderResult,
} from "@docusaurus/theme-mermaid/client";
import { diagramId } from "@site/plugins/figure-ids";
import { Maximize2, RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";
import styles from "./styles.module.css";

const MIN_ZOOM = 0.25;
const MAX_ZOOM = 4;
const ZOOM_STEP = 1.25;

// Mermaid loads the label font, measures the labels, and draws the diagram
// once. Its colors are CSS variables (src/css/custom.css), so it follows the
// color mode without being drawn again.
function MermaidDiagram({ value }: Props): React.JSX.Element | null {
  const result = useMermaidRenderResult({ text: value });
  if (!result) return null;
  // Mermaid calls the drawing an image, whose text a screen reader skips. As
  // a document, its labels are read out, with a space of no size between the
  // lines of each, which would otherwise run together ("Vendorinvoice").
  const svg = result.svg
    .replace('role="img"', 'role="graphics-document document"')
    .replaceAll(
      "</tspan><tspan x=",
      '</tspan><tspan font-size="0"> </tspan><tspan x=',
    );
  return (
    <div
      className={`${MermaidContainerClassName} ${styles.container}`}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

// A Mermaid diagram with an "Enlarge" control that opens it at full size in
// an overlay, where it can be zoomed and scrolled. The control (and clicking
// the diagram) is offered only when the diagram is drawn smaller than its
// natural size to fit the column; a diagram already shown in full needs no
// enlarged view. Its ID, the comment on its first line (plugins/figure-ids.ts),
// is its anchor.
export default function Mermaid(props: Props): React.JSX.Element {
  const figureRef = useRef<HTMLDivElement>(null);
  const expandButtonRef = useRef<HTMLButtonElement>(null);
  const [source, setSource] = useState<SVGSVGElement | null>(null);
  const [scaledDown, setScaledDown] = useState(false);

  // Compare the drawn width with the diagram's natural width (its viewBox).
  // The figure resizes when the diagram renders and when the column width
  // changes, so observing it covers both.
  useEffect(() => {
    const figure = figureRef.current;
    if (!figure) return;
    const update = () => {
      const svg = figure.querySelector<SVGSVGElement>(
        `.${MermaidContainerClassName} svg`,
      );
      const natural = svg?.viewBox.baseVal?.width ?? 0;
      setScaledDown(
        !!svg && natural > 0 && svg.getBoundingClientRect().width < natural - 1,
      );
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(figure);
    return () => observer.disconnect();
  }, []);

  const open = useCallback(() => {
    // The diagram renders client-side, so it may not exist yet.
    const svg = figureRef.current?.querySelector<SVGSVGElement>(
      `.${MermaidContainerClassName} svg`,
    );
    if (svg) setSource(svg);
  }, []);

  const close = useCallback(() => {
    setSource(null);
    expandButtonRef.current?.focus();
  }, []);

  return (
    <div id={diagramId(props.value) ?? undefined} className={styles.figure} ref={figureRef}>
      <div
        className={scaledDown ? styles.zoomable : undefined}
        onClick={scaledDown ? open : undefined}
        title={scaledDown ? "Click to enlarge" : undefined}
      >
        <ErrorBoundary
          fallback={(params) => (
            <ErrorBoundaryErrorMessageFallback {...params} />
          )}
        >
          <MermaidDiagram {...props} />
        </ErrorBoundary>
      </div>
      {scaledDown && (
        <button
          ref={expandButtonRef}
          type="button"
          className={styles.expandButton}
          onClick={open}
          aria-label="Enlarge diagram"
          title="Enlarge diagram"
        >
          <Maximize2 size={16} aria-hidden="true" />
        </button>
      )}
      {source && <ZoomOverlay source={source} onClose={close} />}
    </div>
  );
}

function ZoomOverlay({
  source,
  onClose,
}: {
  source: SVGSVGElement;
  onClose: () => void;
}): React.JSX.Element {
  const viewportRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const box = source.viewBox.baseVal;
  const [fitZoom, setFitZoom] = useState(1);
  const [zoom, setZoom] = useState(1);

  // Copy the rendered diagram into the overlay and pick a starting zoom:
  // natural size for wide diagrams (scroll to pan), enlarged for small ones.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const clone = source.cloneNode(true) as SVGSVGElement;
    // Its colors are in the style attribute, so only the width cap goes.
    clone.style.maxWidth = "none";
    clone.removeAttribute("id");
    viewport.replaceChildren(clone);
    svgRef.current = clone;

    const fit = Math.min(
      (viewport.clientWidth - 48) / box.width,
      (viewport.clientHeight - 48) / box.height,
    );
    const start = Math.min(Math.max(fit, 1), 2);
    setFitZoom(start);
    setZoom(start);
  }, [source, box.width, box.height]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    svg.setAttribute("width", String(box.width * zoom));
    svg.setAttribute("height", String(box.height * zoom));
  }, [zoom, box.width, box.height]);

  const zoomBy = useCallback((factor: number) => {
    setZoom((z) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, z * factor)));
  }, []);

  // Keyboard shortcuts, focus, and page scroll lock while the overlay is open.
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "+" || e.key === "=") zoomBy(ZOOM_STEP);
      else if (e.key === "-") zoomBy(1 / ZOOM_STEP);
      else if (e.key === "0") setZoom(fitZoom);
    };
    window.addEventListener("keydown", handler);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = overflow;
    };
  }, [onClose, zoomBy, fitZoom]);

  return createPortal(
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label="Enlarged diagram"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.toolbar}>
        <button
          type="button"
          className={styles.toolButton}
          onClick={() => zoomBy(1 / ZOOM_STEP)}
          aria-label="Zoom out"
          title="Zoom out (-)"
        >
          <ZoomOut size={18} aria-hidden="true" />
        </button>
        <span className={styles.zoomLevel} aria-live="polite">
          {Math.round(zoom * 100)}%
        </span>
        <button
          type="button"
          className={styles.toolButton}
          onClick={() => zoomBy(ZOOM_STEP)}
          aria-label="Zoom in"
          title="Zoom in (+)"
        >
          <ZoomIn size={18} aria-hidden="true" />
        </button>
        <button
          type="button"
          className={styles.toolButton}
          onClick={() => setZoom(fitZoom)}
          aria-label="Reset zoom"
          title="Reset zoom (0)"
        >
          <RotateCcw size={18} aria-hidden="true" />
        </button>
        <button
          ref={closeButtonRef}
          type="button"
          className={styles.toolButton}
          onClick={onClose}
          aria-label="Close enlarged diagram"
          title="Close (Esc)"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>
      <div
        className={styles.viewport}
        ref={viewportRef}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      />
    </div>,
    document.body,
  );
}
