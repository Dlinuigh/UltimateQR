import type { NoteAlignment, NotesSettings } from "../types";

interface NotesPanelProps {
  notes: NotesSettings;
  onChange: (notes: NotesSettings) => void;
}

export function NotesPanel({ notes, onChange }: NotesPanelProps) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <span>03</span>
        <h2>四周备注</h2>
      </div>

      <div className="note-grid">
        <label className="note-top">
          上方备注
          <textarea
            rows={2}
            value={notes.top}
            onChange={(event) =>
              onChange({ ...notes, top: event.currentTarget.value })
            }
          />
        </label>
        <label className="note-left">
          左侧备注
          <textarea
            rows={2}
            value={notes.left}
            onChange={(event) =>
              onChange({ ...notes, left: event.currentTarget.value })
            }
          />
        </label>
        <label className="note-right">
          右侧备注
          <textarea
            rows={2}
            value={notes.right}
            onChange={(event) =>
              onChange({ ...notes, right: event.currentTarget.value })
            }
          />
        </label>
        <label className="note-bottom">
          下方备注
          <textarea
            rows={2}
            value={notes.bottom}
            onChange={(event) =>
              onChange({ ...notes, bottom: event.currentTarget.value })
            }
          />
        </label>
      </div>

      <div className="field-grid two-columns">
        <label>
          字号
          <input
            type="range"
            min={12}
            max={48}
            step={1}
            value={notes.fontSize}
            onChange={(event) =>
              onChange({ ...notes, fontSize: Number(event.currentTarget.value) })
            }
          />
          <small>{notes.fontSize}px</small>
        </label>
        <label>
          间距
          <input
            type="range"
            min={8}
            max={80}
            step={4}
            value={notes.gap}
            onChange={(event) =>
              onChange({ ...notes, gap: Number(event.currentTarget.value) })
            }
          />
          <small>{notes.gap}px</small>
        </label>
        <label>
          文字颜色
          <input
            type="color"
            value={notes.color}
            onChange={(event) =>
              onChange({ ...notes, color: event.currentTarget.value })
            }
          />
        </label>
        <label>
          对齐
          <select
            value={notes.align}
            onChange={(event) =>
              onChange({
                ...notes,
                align: event.currentTarget.value as NoteAlignment,
              })
            }
          >
            <option value="left">左对齐</option>
            <option value="center">居中</option>
            <option value="right">右对齐</option>
          </select>
        </label>
      </div>
    </section>
  );
}
