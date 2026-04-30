# ultimateQR 开发计划

## 技术方案

- 在 Documents 目录创建新项目目录 `/Users/lion/Documents/ultimateQR`，初始化 Tauri v2 + React + TypeScript + Vite。
- 初始化时同步创建 `README.md`、`CHANGELOG.md` 和 `docs/`。
- 将本开发计划保存到 `docs/plan.md`，作为项目内可追踪的实施文档。
- 前端负责二维码编辑器、内容模板表单、实时预览和导出交互；Tauri 后端仅保留桌面壳、本地文件保存等必要能力。
- 二维码生成优先使用前端库完成，便于实时预览；复杂导出使用浏览器 Canvas/SVG 生成 PNG 或 SVG。

## 功能范围

- 内容类型：普通文本、URL、Wi-Fi、联系人 vCard、短信、邮箱。
- 样式设置：二维码尺寸、边距、前景色、背景色、纠错级别、点/方块样式、圆角倾向、可选 Logo 占位。
- 四周备注：支持上、下、左、右四个方向分别输入文本；支持字体大小、颜色、对齐和与二维码间距。
- 预览区域：实时合成二维码和备注，展示最终导出效果。
- 导出能力：保存为 PNG；如果库支持稳定 SVG 输出，再加入 SVG 导出。

## 目录规划

- `README.md`：项目介绍、运行方式、功能说明。
- `CHANGELOG.md`：版本变更记录。
- `docs/plan.md`：开发计划与实施范围。
- `src/App.tsx`：主应用布局与状态编排。
- `src/components/`：模板表单、样式面板、备注面板、预览画布、导出按钮。
- `src/lib/qrPayload.ts`：把不同内容模板转换为二维码文本 payload。
- `src/lib/renderQr.ts`：二维码和备注合成渲染逻辑。
- `src/types.ts`：共享类型定义。

## 实施步骤

1. 初始化 `ultimateQR` 项目并安装二维码生成、画布导出相关依赖。
2. 创建 `README.md`、`CHANGELOG.md`、`docs/`，并把本计划保存为 `docs/plan.md`。
3. 搭建 React 应用骨架，创建左右分栏编辑器布局。
4. 实现内容模板到二维码 payload 的转换逻辑。
5. 实现样式配置和四周备注配置表单。
6. 实现实时预览渲染，确保备注能正确出现在二维码上、下、左、右。
7. 实现 PNG 导出，并在可行时补充 SVG 导出。
8. 运行类型检查、构建检查，并补充关键转换逻辑的轻量测试或示例验证。
