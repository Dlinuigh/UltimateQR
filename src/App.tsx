import { useMemo, useState } from "react";
import "./App.css";
import {
  ContentForm,
  createDefaultContent,
} from "./components/ContentForm";
import { NotesPanel } from "./components/NotesPanel";
import { QrPreview } from "./components/QrPreview";
import { StylePanel } from "./components/StylePanel";
import { buildQrPayload } from "./lib/qrPayload";
import type { NotesSettings, QrContent, QrStyle } from "./types";

function App() {
  const [content, setContent] = useState<QrContent>(
    createDefaultContent("text"),
  );
  const [style, setStyle] = useState<QrStyle>({
    size: 360,
    margin: 24,
    foreground: "#111827",
    background: "#ffffff",
    errorCorrectionLevel: "H",
    moduleShape: "rounded",
    cornerRadius: 28,
    logoText: "QR",
  });
  const [notes, setNotes] = useState<NotesSettings>({
    top: "项目：ultimateQR",
    right: "右侧备注",
    bottom: "扫码查看内容",
    left: "左侧备注",
    fontSize: 18,
    color: "#1f2937",
    gap: 20,
    align: "center",
  });

  const payload = useMemo(() => buildQrPayload(content), [content]);

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">Tauri QR Studio</p>
          <h1>ultimateQR</h1>
          <p>
            从文本、链接、Wi-Fi、联系人、短信和邮箱模板生成二维码，并为四周备注留出完整排版空间。
          </p>
        </div>
        <div className="hero-badge">
          <span>PNG</span>
          <span>实时预览</span>
        </div>
      </section>

      <div className="workspace">
        <div className="editor-stack">
          <ContentForm content={content} onChange={setContent} />
          <StylePanel style={style} onChange={setStyle} />
          <NotesPanel notes={notes} onChange={setNotes} />
        </div>
        <QrPreview payload={payload} style={style} notes={notes} />
      </div>
    </main>
  );
}

export default App;
