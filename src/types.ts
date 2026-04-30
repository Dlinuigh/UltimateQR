export type QrContentType = "text" | "url" | "wifi" | "vcard" | "sms" | "email";

export type WifiEncryption = "WPA" | "WEP" | "nopass";

export type ErrorCorrectionLevel = "L" | "M" | "Q" | "H";

export type ModuleShape = "square" | "dots" | "rounded";

export type NoteAlignment = "left" | "center" | "right";

export type QrContent =
  | {
      type: "text";
      text: string;
    }
  | {
      type: "url";
      url: string;
    }
  | {
      type: "wifi";
      ssid: string;
      password: string;
      encryption: WifiEncryption;
      hidden: boolean;
    }
  | {
      type: "vcard";
      fullName: string;
      organization: string;
      title: string;
      phone: string;
      email: string;
      website: string;
    }
  | {
      type: "sms";
      phone: string;
      message: string;
    }
  | {
      type: "email";
      email: string;
      subject: string;
      body: string;
    };

export interface QrStyle {
  size: number;
  margin: number;
  foreground: string;
  background: string;
  errorCorrectionLevel: ErrorCorrectionLevel;
  moduleShape: ModuleShape;
  cornerRadius: number;
  logoText: string;
}

export interface NotesSettings {
  top: string;
  right: string;
  bottom: string;
  left: string;
  fontSize: number;
  color: string;
  gap: number;
  align: NoteAlignment;
}
