import type { QrContent, QrContentType, WifiEncryption } from "../types";

interface ContentFormProps {
  content: QrContent;
  onChange: (content: QrContent) => void;
}

const contentTypes: Array<{ value: QrContentType; label: string }> = [
  { value: "text", label: "普通文本" },
  { value: "url", label: "URL" },
  { value: "wifi", label: "Wi-Fi" },
  { value: "vcard", label: "联系人" },
  { value: "sms", label: "短信" },
  { value: "email", label: "邮箱" },
];

export const createDefaultContent = (type: QrContentType): QrContent => {
  switch (type) {
    case "text":
      return { type, text: "欢迎使用 ultimateQR" };
    case "url":
      return { type, url: "https://tauri.app" };
    case "wifi":
      return {
        type,
        ssid: "Office WiFi",
        password: "password123",
        encryption: "WPA",
        hidden: false,
      };
    case "vcard":
      return {
        type,
        fullName: "Ada Lovelace",
        organization: "ultimateQR",
        title: "Engineer",
        phone: "+86 138 0000 0000",
        email: "hello@example.com",
        website: "https://example.com",
      };
    case "sms":
      return { type, phone: "+86 138 0000 0000", message: "你好" };
    case "email":
      return {
        type,
        email: "hello@example.com",
        subject: "来自 ultimateQR",
        body: "这是一封由二维码生成的邮件。",
      };
    default: {
      const exhaustive: never = type;
      return exhaustive;
    }
  }
};

export function ContentForm({ content, onChange }: ContentFormProps) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <span>01</span>
        <h2>内容模板</h2>
      </div>

      <label>
        类型
        <select
          value={content.type}
          onChange={(event) =>
            onChange(createDefaultContent(event.currentTarget.value as QrContentType))
          }
        >
          {contentTypes.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </label>

      {content.type === "text" && (
        <label>
          文本
          <textarea
            rows={5}
            value={content.text}
            onChange={(event) =>
              onChange({ ...content, text: event.currentTarget.value })
            }
          />
        </label>
      )}

      {content.type === "url" && (
        <label>
          链接
          <input
            value={content.url}
            onChange={(event) =>
              onChange({ ...content, url: event.currentTarget.value })
            }
            placeholder="https://example.com"
          />
        </label>
      )}

      {content.type === "wifi" && (
        <div className="field-grid">
          <label>
            网络名称
            <input
              value={content.ssid}
              onChange={(event) =>
                onChange({ ...content, ssid: event.currentTarget.value })
              }
            />
          </label>
          <label>
            密码
            <input
              value={content.password}
              onChange={(event) =>
                onChange({ ...content, password: event.currentTarget.value })
              }
              disabled={content.encryption === "nopass"}
            />
          </label>
          <label>
            加密
            <select
              value={content.encryption}
              onChange={(event) =>
                onChange({
                  ...content,
                  encryption: event.currentTarget.value as WifiEncryption,
                })
              }
            >
              <option value="WPA">WPA/WPA2</option>
              <option value="WEP">WEP</option>
              <option value="nopass">无密码</option>
            </select>
          </label>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={content.hidden}
              onChange={(event) =>
                onChange({ ...content, hidden: event.currentTarget.checked })
              }
            />
            隐藏网络
          </label>
        </div>
      )}

      {content.type === "vcard" && (
        <div className="field-grid">
          <label>
            姓名
            <input
              value={content.fullName}
              onChange={(event) =>
                onChange({ ...content, fullName: event.currentTarget.value })
              }
            />
          </label>
          <label>
            公司
            <input
              value={content.organization}
              onChange={(event) =>
                onChange({ ...content, organization: event.currentTarget.value })
              }
            />
          </label>
          <label>
            职位
            <input
              value={content.title}
              onChange={(event) =>
                onChange({ ...content, title: event.currentTarget.value })
              }
            />
          </label>
          <label>
            电话
            <input
              value={content.phone}
              onChange={(event) =>
                onChange({ ...content, phone: event.currentTarget.value })
              }
            />
          </label>
          <label>
            邮箱
            <input
              value={content.email}
              onChange={(event) =>
                onChange({ ...content, email: event.currentTarget.value })
              }
            />
          </label>
          <label>
            网站
            <input
              value={content.website}
              onChange={(event) =>
                onChange({ ...content, website: event.currentTarget.value })
              }
            />
          </label>
        </div>
      )}

      {content.type === "sms" && (
        <div className="field-grid">
          <label>
            手机号
            <input
              value={content.phone}
              onChange={(event) =>
                onChange({ ...content, phone: event.currentTarget.value })
              }
            />
          </label>
          <label>
            短信内容
            <textarea
              rows={4}
              value={content.message}
              onChange={(event) =>
                onChange({ ...content, message: event.currentTarget.value })
              }
            />
          </label>
        </div>
      )}

      {content.type === "email" && (
        <div className="field-grid">
          <label>
            收件人
            <input
              value={content.email}
              onChange={(event) =>
                onChange({ ...content, email: event.currentTarget.value })
              }
            />
          </label>
          <label>
            主题
            <input
              value={content.subject}
              onChange={(event) =>
                onChange({ ...content, subject: event.currentTarget.value })
              }
            />
          </label>
          <label>
            正文
            <textarea
              rows={4}
              value={content.body}
              onChange={(event) =>
                onChange({ ...content, body: event.currentTarget.value })
              }
            />
          </label>
        </div>
      )}
    </section>
  );
}
