import QRCode from "qrcode";
import type { NotesSettings, QrStyle } from "../types";

const PADDING = 28;
const NOTE_LINE_HEIGHT = 1.25;

type QrMatrix = {
  modules: {
    size: number;
    get: (row: number, column: number) => boolean | number;
  };
};

const splitLines = (text: string) =>
  text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

const measureLines = (
  ctx: CanvasRenderingContext2D,
  lines: string[],
  fontSize: number,
) => {
  if (lines.length === 0) {
    return { width: 0, height: 0 };
  }

  return {
    width: Math.max(...lines.map((line) => ctx.measureText(line).width)),
    height: lines.length * fontSize * NOTE_LINE_HEIGHT,
  };
};

const roundedRect = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) => {
  const safeRadius = Math.min(radius, width / 2, height / 2);

  ctx.beginPath();
  ctx.moveTo(x + safeRadius, y);
  ctx.arcTo(x + width, y, x + width, y + height, safeRadius);
  ctx.arcTo(x + width, y + height, x, y + height, safeRadius);
  ctx.arcTo(x, y + height, x, y, safeRadius);
  ctx.arcTo(x, y, x + width, y, safeRadius);
  ctx.closePath();
  ctx.fill();
};

const drawTextBlock = (
  ctx: CanvasRenderingContext2D,
  lines: string[],
  x: number,
  y: number,
  width: number,
  fontSize: number,
  align: CanvasTextAlign,
) => {
  if (lines.length === 0) {
    return;
  }

  const lineHeight = fontSize * NOTE_LINE_HEIGHT;
  const anchorX =
    align === "left" ? x : align === "right" ? x + width : x + width / 2;

  lines.forEach((line, index) => {
    ctx.fillText(line, anchorX, y + index * lineHeight);
  });
};

const drawQrModules = (
  ctx: CanvasRenderingContext2D,
  matrix: QrMatrix,
  style: QrStyle,
  x: number,
  y: number,
) => {
  const moduleCount = matrix.modules.size;
  const drawableSize = style.size - style.margin * 2;
  const moduleSize = drawableSize / moduleCount;

  ctx.fillStyle = style.background;
  ctx.fillRect(x, y, style.size, style.size);
  ctx.fillStyle = style.foreground;

  for (let row = 0; row < moduleCount; row += 1) {
    for (let column = 0; column < moduleCount; column += 1) {
      if (!matrix.modules.get(row, column)) {
        continue;
      }

      const moduleX = x + style.margin + column * moduleSize;
      const moduleY = y + style.margin + row * moduleSize;

      if (style.moduleShape === "dots") {
        ctx.beginPath();
        ctx.arc(
          moduleX + moduleSize / 2,
          moduleY + moduleSize / 2,
          moduleSize * 0.42,
          0,
          Math.PI * 2,
        );
        ctx.fill();
        continue;
      }

      if (style.moduleShape === "rounded") {
        const radius = moduleSize * (style.cornerRadius / 100);
        roundedRect(ctx, moduleX, moduleY, moduleSize, moduleSize, radius);
        continue;
      }

      ctx.fillRect(moduleX, moduleY, moduleSize, moduleSize);
    }
  }

  if (style.logoText.trim()) {
    const logoSize = style.size * 0.18;
    const logoX = x + style.size / 2 - logoSize / 2;
    const logoY = y + style.size / 2 - logoSize / 2;

    ctx.fillStyle = style.background;
    roundedRect(ctx, logoX, logoY, logoSize, logoSize, 12);
    ctx.fillStyle = style.foreground;
    ctx.font = `700 ${Math.max(14, logoSize / 4)}px Inter, Arial, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(
      style.logoText.trim().slice(0, 4),
      x + style.size / 2,
      y + style.size / 2,
    );
  }
};

export async function renderQrCanvas(
  canvas: HTMLCanvasElement,
  payload: string,
  style: QrStyle,
  notes: NotesSettings,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas context is unavailable.");
  }

  const matrix = QRCode.create(payload, {
    errorCorrectionLevel: style.errorCorrectionLevel,
  }) as unknown as QrMatrix;

  ctx.font = `${notes.fontSize}px Inter, Arial, sans-serif`;
  const topLines = splitLines(notes.top);
  const rightLines = splitLines(notes.right);
  const bottomLines = splitLines(notes.bottom);
  const leftLines = splitLines(notes.left);

  const topSize = measureLines(ctx, topLines, notes.fontSize);
  const rightSize = measureLines(ctx, rightLines, notes.fontSize);
  const bottomSize = measureLines(ctx, bottomLines, notes.fontSize);
  const leftSize = measureLines(ctx, leftLines, notes.fontSize);

  const sideWidth =
    Math.max(leftSize.width, rightSize.width) > 0
      ? Math.max(leftSize.width, rightSize.width) + PADDING
      : 0;
  const topHeight = topSize.height > 0 ? topSize.height + notes.gap : 0;
  const bottomHeight =
    bottomSize.height > 0 ? bottomSize.height + notes.gap : 0;

  canvas.width = Math.ceil(PADDING * 2 + sideWidth * 2 + style.size);
  canvas.height = Math.ceil(
    PADDING * 2 + topHeight + style.size + bottomHeight,
  );

  ctx.fillStyle = style.background;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.font = `${notes.fontSize}px Inter, Arial, sans-serif`;
  ctx.textBaseline = "top";
  ctx.fillStyle = notes.color;

  const qrX = PADDING + sideWidth;
  const qrY = PADDING + topHeight;
  const textWidth = canvas.width - PADDING * 2;

  drawTextBlock(
    ctx,
    topLines,
    PADDING,
    PADDING,
    textWidth,
    notes.fontSize,
    notes.align,
  );

  drawTextBlock(
    ctx,
    leftLines,
    PADDING,
    qrY + style.size / 2 - leftSize.height / 2,
    Math.max(sideWidth - PADDING, 1),
    notes.fontSize,
    notes.align,
  );

  drawQrModules(ctx, matrix, style, qrX, qrY);

  ctx.fillStyle = notes.color;
  ctx.font = `${notes.fontSize}px Inter, Arial, sans-serif`;
  ctx.textBaseline = "top";

  drawTextBlock(
    ctx,
    rightLines,
    qrX + style.size + PADDING,
    qrY + style.size / 2 - rightSize.height / 2,
    Math.max(sideWidth - PADDING, 1),
    notes.fontSize,
    notes.align,
  );

  drawTextBlock(
    ctx,
    bottomLines,
    PADDING,
    qrY + style.size + notes.gap,
    textWidth,
    notes.fontSize,
    notes.align,
  );
}

export function downloadCanvasAsPng(canvas: HTMLCanvasElement, filename: string) {
  const link = document.createElement("a");
  link.download = filename;
  link.href = canvas.toDataURL("image/png");
  link.click();
}
