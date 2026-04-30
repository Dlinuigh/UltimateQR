import type { QrContent } from "../types";

const escapeWifiValue = (value: string) =>
  value.replace(/([\\;,":])/g, "\\$1");

const encodeMailPart = (value: string) => encodeURIComponent(value.trim());

export function buildQrPayload(content: QrContent): string {
  switch (content.type) {
    case "text":
      return content.text.trim() || "ultimateQR";
    case "url": {
      const value = content.url.trim();
      if (!value) {
        return "https://example.com";
      }
      return /^https?:\/\//i.test(value) ? value : `https://${value}`;
    }
    case "wifi":
      return [
        "WIFI:",
        `T:${content.encryption};`,
        `S:${escapeWifiValue(content.ssid)};`,
        content.encryption === "nopass"
          ? ""
          : `P:${escapeWifiValue(content.password)};`,
        content.hidden ? "H:true;" : "",
        ";",
      ].join("");
    case "vcard":
      return [
        "BEGIN:VCARD",
        "VERSION:3.0",
        `FN:${content.fullName.trim() || "Unnamed Contact"}`,
        content.organization.trim() ? `ORG:${content.organization.trim()}` : "",
        content.title.trim() ? `TITLE:${content.title.trim()}` : "",
        content.phone.trim() ? `TEL:${content.phone.trim()}` : "",
        content.email.trim() ? `EMAIL:${content.email.trim()}` : "",
        content.website.trim() ? `URL:${content.website.trim()}` : "",
        "END:VCARD",
      ]
        .filter(Boolean)
        .join("\n");
    case "sms":
      return `SMSTO:${content.phone.trim()}:${content.message.trim()}`;
    case "email": {
      const params = new URLSearchParams();
      if (content.subject.trim()) {
        params.set("subject", content.subject.trim());
      }
      if (content.body.trim()) {
        params.set("body", content.body.trim());
      }
      const query = params.toString();
      return `mailto:${encodeMailPart(content.email)}${query ? `?${query}` : ""}`;
    }
    default: {
      const exhaustive: never = content;
      return exhaustive;
    }
  }
}
