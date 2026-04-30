import { useEffect, useRef, useState } from "react";
import { downloadCanvasAsPng, renderQrCanvas } from "../lib/renderQr";
import type { NotesSettings, QrStyle } from "../types";

interface QrPreviewProps {
  payload: string;
  style: QrStyle;
  notes: NotesSettings;
}

export function QrPreview({ payload, style, notes }: QrPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    renderQrCanvas(canvas, payload, style, notes)
      .then(() => setError(""))
      .catch((renderError: unknown) => {
        setError(
          renderError instanceof Error
            ? renderError.message
            : "二维码渲染失败，请减少内容长度后重试。",
        );
      });
  }, [payload, style, notes]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas || error) {
      return;
    }

    downloadCanvasAsPng(canvas, "ultimateQR.png");
  };

  return (
    <aside className="preview-panel">
      <div className="preview-heading">
        <div>
          <span>实时预览</span>
          <h2>最终导出效果</h2>
        </div>
        <button type="button" onClick={handleDownload} disabled={Boolean(error)}>
          导出 PNG
        </button>
      </div>

      <div className="canvas-shell">
        <canvas ref={canvasRef} aria-label="二维码预览" />
      </div>

      {error ? (
        <p className="error-message">{error}</p>
      ) : (
        <p className="helper-text">
          预览会自动合成二维码和四周备注，导出结果与此处一致。
        </p>
      )}

      <details className="payload-card">
        <summary>查看二维码内容</summary>
        <pre>{payload}</pre>
      </details>
    </aside>
  );
}
