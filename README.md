# ultimateQR

ultimateQR 是一个基于 Tauri、React 和 TypeScript 的桌面二维码处理软件。它可以把文本或常见业务模板生成二维码，并在二维码上、下、左、右添加备注文本后导出成图片。

## 功能

- 支持普通文本、URL、Wi-Fi、联系人 vCard、短信和邮箱模板。
- 支持二维码尺寸、边距、纠错级别、前景色、背景色、模块样式和圆角配置。
- 支持四周备注文本、字号、颜色、对齐和间距配置。
- 支持实时预览和 PNG 导出。

## 开发

```bash
npm install
npm run dev
```

## 桌面运行

```bash
npm run tauri dev
```

## 构建

```bash
npm run build
npm run tauri build
```

## 文档

- 开发计划：[docs/plan.md](docs/plan.md)
- 变更记录：[CHANGELOG.md](CHANGELOG.md)
