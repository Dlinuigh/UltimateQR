import type {
  ErrorCorrectionLevel,
  ModuleShape,
  QrStyle,
} from "../types";

interface StylePanelProps {
  style: QrStyle;
  onChange: (style: QrStyle) => void;
}

export function StylePanel({ style, onChange }: StylePanelProps) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <span>02</span>
        <h2>二维码样式</h2>
      </div>

      <div className="field-grid two-columns">
        <label>
          尺寸
          <input
            type="range"
            min={180}
            max={720}
            step={20}
            value={style.size}
            onChange={(event) =>
              onChange({ ...style, size: Number(event.currentTarget.value) })
            }
          />
          <small>{style.size}px</small>
        </label>
        <label>
          边距
          <input
            type="range"
            min={8}
            max={64}
            step={4}
            value={style.margin}
            onChange={(event) =>
              onChange({ ...style, margin: Number(event.currentTarget.value) })
            }
          />
          <small>{style.margin}px</small>
        </label>
        <label>
          前景色
          <input
            type="color"
            value={style.foreground}
            onChange={(event) =>
              onChange({ ...style, foreground: event.currentTarget.value })
            }
          />
        </label>
        <label>
          背景色
          <input
            type="color"
            value={style.background}
            onChange={(event) =>
              onChange({ ...style, background: event.currentTarget.value })
            }
          />
        </label>
        <label>
          纠错级别
          <select
            value={style.errorCorrectionLevel}
            onChange={(event) =>
              onChange({
                ...style,
                errorCorrectionLevel: event.currentTarget
                  .value as ErrorCorrectionLevel,
              })
            }
          >
            <option value="L">L - 最大容量</option>
            <option value="M">M - 标准</option>
            <option value="Q">Q - 高可靠</option>
            <option value="H">H - Logo 友好</option>
          </select>
        </label>
        <label>
          模块样式
          <select
            value={style.moduleShape}
            onChange={(event) =>
              onChange({
                ...style,
                moduleShape: event.currentTarget.value as ModuleShape,
              })
            }
          >
            <option value="square">方块</option>
            <option value="rounded">圆角</option>
            <option value="dots">点状</option>
          </select>
        </label>
        <label>
          圆角强度
          <input
            type="range"
            min={0}
            max={50}
            step={5}
            value={style.cornerRadius}
            disabled={style.moduleShape !== "rounded"}
            onChange={(event) =>
              onChange({
                ...style,
                cornerRadius: Number(event.currentTarget.value),
              })
            }
          />
          <small>{style.cornerRadius}%</small>
        </label>
        <label>
          Logo 文本
          <input
            maxLength={4}
            value={style.logoText}
            onChange={(event) =>
              onChange({ ...style, logoText: event.currentTarget.value })
            }
            placeholder="可选"
          />
        </label>
      </div>
    </section>
  );
}
