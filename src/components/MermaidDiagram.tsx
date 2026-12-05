"use client";

import { useEffect, useId, useRef, useState } from "react";

interface MermaidDiagramProps {
  readonly source: string;
}

export function MermaidDiagram({ source }: MermaidDiagramProps) {
  const instanceId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const diagramRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [isRendering, setIsRendering] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let renderCount = 0;

    const renderDiagram = async () => {
      const currentRender = ++renderCount;
      setError(null);
      setIsRendering(true);

      try {
        const { default: mermaid } = await import("mermaid");
        const styles = getComputedStyle(document.documentElement);

        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          suppressErrorRendering: true,
          theme: "base",
          themeVariables: {
            background: styles.getPropertyValue("--bg").trim(),
            primaryColor: styles.getPropertyValue("--bg-elevated").trim(),
            primaryTextColor: styles.getPropertyValue("--text").trim(),
            primaryBorderColor: styles
              .getPropertyValue("--border-strong")
              .trim(),
            lineColor: styles.getPropertyValue("--text-muted").trim(),
            secondaryColor: styles.getPropertyValue("--bg").trim(),
            secondaryTextColor: styles.getPropertyValue("--text").trim(),
            tertiaryColor: styles.getPropertyValue("--bg-elevated").trim(),
            tertiaryTextColor: styles.getPropertyValue("--text").trim(),
          },
        });

        const { svg } = await mermaid.render(
          `mermaid-${instanceId}-${currentRender}`,
          source
        );

        if (cancelled || currentRender !== renderCount) {
          return;
        }

        const diagram = diagramRef.current;
        if (!diagram) {
          throw new Error("Mermaid diagram container is unavailable.");
        }

        diagram.innerHTML = svg;
        setIsRendering(false);
      } catch (renderError: unknown) {
        if (cancelled || currentRender !== renderCount) {
          return;
        }

        diagramRef.current?.replaceChildren();
        setError(
          renderError instanceof Error
            ? renderError.message
            : String(renderError)
        );
        setIsRendering(false);
      }
    };

    const observer = new MutationObserver(() => {
      void renderDiagram();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    void renderDiagram();

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [instanceId, source]);

  return (
    <figure className="article-mermaid">
      {isRendering && (
        <p className="article-mermaid-status" role="status">
          Rendering diagram…
        </p>
      )}
      {error && (
        <figcaption className="article-mermaid-error" role="alert">
          Mermaid could not render this diagram: {error}
        </figcaption>
      )}
      <div
        ref={diagramRef}
        className="article-mermaid-content"
        role="img"
        aria-label="Mermaid diagram"
      />
    </figure>
  );
}
