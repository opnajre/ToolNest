import { useRef, useState, type PointerEvent } from "react";

type Point = { x: number; y: number };
type Box = { start: Point; end: Point };

export function PrivacyCleaner({ t }: { t: (text: string) => string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const image = useRef<ImageBitmap | null>(null);
  const drag = useRef<{ id: number; start: Point } | null>(null);
  const loadId = useRef(0);
  const [boxes, setBoxes] = useState<Box[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);

  function paint(regions: Box[]) {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx || !image.current) return;
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.drawImage(image.current, 0, 0);
    ctx.fillStyle = "#000";
    for (const { start, end } of regions) {
      const left = Math.floor(Math.min(start.x, end.x));
      const top = Math.floor(Math.min(start.y, end.y));
      ctx.fillRect(
        left,
        top,
        Math.ceil(Math.max(start.x, end.x)) - left,
        Math.ceil(Math.max(start.y, end.y)) - top,
      );
    }
  }

  async function load(file?: File) {
    const request = ++loadId.current;
    drag.current = null;
    setReady(false);
    setError(false);
    setBoxes([]);
    image.current?.close();
    image.current = null;
    if (!file) return;
    try {
      const bitmap = await createImageBitmap(file);
      const surface = canvas.current;
      if (!surface || request !== loadId.current) {
        bitmap.close();
        return;
      }
      image.current = bitmap;
      surface.width = bitmap.width;
      surface.height = bitmap.height;
      paint([]);
      setReady(true);
    } catch {
      if (request === loadId.current) setError(true);
    }
  }

  function point(event: PointerEvent<HTMLCanvasElement>): Point {
    const surface = event.currentTarget;
    const bounds = surface.getBoundingClientRect();
    return {
      x: Math.max(
        0,
        Math.min(
          surface.width,
          ((event.clientX - bounds.left) * surface.width) / bounds.width,
        ),
      ),
      y: Math.max(
        0,
        Math.min(
          surface.height,
          ((event.clientY - bounds.top) * surface.height) / bounds.height,
        ),
      ),
    };
  }

  function download() {
    paint(boxes);
    canvas.current?.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "redacted-screenshot.png";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, "image/png");
  }

  return (
    <div className="privacy-cleaner">
      <label>
        {t("Choose screenshot|स्क्रीनशॉट चुनें")}
        <input
          type="file"
          accept="image/*"
          onChange={(event) => void load(event.target.files?.[0])}
        />
      </label>
      {error && (
        <p role="alert">
          {t("Could not open this image.|यह चित्र नहीं खुल सका।")}
        </p>
      )}
      {ready && (
        <p>
          {t(
            "Drag over each detail to cover it with a solid box. Your image stays in your browser.|निजी जानकारी पर खींचकर काला बॉक्स बनाएं। चित्र आपके ब्राउज़र में ही रहता है।",
          )}
        </p>
      )}
      <canvas
        hidden={!ready}
        ref={canvas}
        aria-label={t("Screenshot redaction preview|स्क्रीनशॉट का प्रीव्यू")}
        onPointerDown={(event) => {
          if (drag.current || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { id: event.pointerId, start: point(event) };
        }}
        onPointerMove={(event) => {
          if (drag.current?.id === event.pointerId) {
            paint([...boxes, { start: drag.current.start, end: point(event) }]);
          }
        }}
        onPointerUp={(event) => {
          if (drag.current?.id !== event.pointerId) return;
          const { start } = drag.current;
          const end = point(event);
          drag.current = null;
          const updated =
            start.x !== end.x && start.y !== end.y
              ? [...boxes, { start, end }]
              : boxes;
          setBoxes(updated);
          paint(updated);
        }}
        onLostPointerCapture={(event) => {
          if (drag.current?.id !== event.pointerId) return;
          drag.current = null;
          paint(boxes);
        }}
      />
      {ready && (
        <div className="privacy-actions">
          <button
            type="button"
            disabled={!boxes.length}
            onClick={() => {
              const updated = boxes.slice(0, -1);
              setBoxes(updated);
              paint(updated);
            }}
          >
            {t("Undo last box|पिछला बॉक्स हटाएं")}
          </button>
          <button
            type="button"
            className="active"
            disabled={!boxes.length}
            onClick={download}
          >
            {t("Download PNG|PNG डाउनलोड करें")}
          </button>
        </div>
      )}
    </div>
  );
}
