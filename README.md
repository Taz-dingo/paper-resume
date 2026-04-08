# PaperResume

一个用 Web 技术维护的简历项目，目标是替代 Word 反复改文案和样式的流程，并且对 AI / agent 修改友好。

核心特点：

- React + TypeScript + Tailwind CSS + shadcn/ui 风格基础组件
- 内容、布局、样式分层，避免把简历文案写死在 JSX
- public 模板与 private 真实数据分离
- 默认适配中文简历排版
- 支持 A4 打印与稳定导出 PDF
- 方便后续扩展成中英文版、不同岗位版、单页 / 双页版

## 快速开始

```bash
pnpm install
pnpm dev
```

本地启动后打开浏览器即可预览简历页面。

## 数据机制

项目按“公开模板 + 本地私有数据”设计：

- `src/data/resume.sample.ts`
  公开示例简历数据，可放心提交到 git。
- `src/data/resume.private.ts`
  本地私有简历数据，已加入 `.gitignore`，不会被提交。
- `src/data/index.ts`
  统一数据入口。优先读取 private 数据；如果 private 文件不存在，则自动回退到 sample 数据。

创建本地私有简历文件：

```bash
pnpm resume:private
```

执行后会自动生成 `src/data/resume.private.ts`。后续你主要改这个文件即可。

## 目录说明

关键文件如下：

- `src/types/resume.ts`
  简历数据类型定义。后续如果你要扩展语言版本、岗位版本、不同版式，先看这里。
- `src/data/resume.sample.ts`
  公共模板示例数据。
- `src/data/resume.private.ts`
  你的真实简历数据，本地文件，不进 git。
- `src/data/index.ts`
  数据选择与回退逻辑。
- `src/components/resume/resume-shell.tsx`
  页面外层预览壳，包含提示条和打印按钮。
- `src/components/resume/resume-document.tsx`
  简历主体渲染逻辑。
- `src/components/resume/section-heading.tsx`
  各模块标题样式。
- `src/components/ui/*`
  shadcn/ui 风格基础组件。
- `src/index.css`
  主题变量、全局样式和打印样式。
- `scripts/create-private-resume.mjs`
  初始化 private 简历文件。
- `scripts/export-pdf.mjs`
  自动导出 PDF 脚本。

## 以后怎么改

改内容：

- 优先编辑 `src/data/resume.private.ts`
- 如果你想改公开模板，编辑 `src/data/resume.sample.ts`
- 如果你想扩展字段结构，编辑 `src/types/resume.ts`

改样式：

- 主题、纸张、打印规则：`src/index.css`
- 页面结构和模块布局：`src/components/resume/*.tsx`
- 通用按钮、徽章等基础 UI：`src/components/ui/*.tsx`

## PDF 导出

### 方式 1：浏览器打印

页面顶部已经有“打印 / 导出 PDF”按钮，也可以直接使用浏览器打印：

1. 打开页面
2. 点击“打印 / 导出 PDF”
3. 目标选择“Save as PDF”
4. 纸张选择 `A4`
5. 建议关闭浏览器自带页眉页脚
6. 建议开启背景图形，以保留页面细节

### 方式 2：脚本自动导出

首次使用先安装 Playwright 的 Chromium：

```bash
pnpm pdf:setup
```

然后执行导出：

```bash
pnpm pdf:export
```

默认输出到：

```bash
exports/paper-resume.pdf
```

## 当前版式策略

当前默认模板是：

- 中文优先
- 简洁、专业、现代
- 单页 A4 优先
- 屏幕预览与打印输出同时兼顾

如果后面要扩展：

- 中文 / 英文版：可以新增不同数据文件，或在数据结构里补 `locale` 版本
- 不同岗位版：可以复制 `resume.private.ts` 为不同私有版本，再由 `index.ts` 控制入口
- 单页 / 双页版：可以增加新的布局组件，并在数据中切换 `pageTarget`

## 常用命令

```bash
pnpm dev
pnpm lint
pnpm build
pnpm check
pnpm resume:private
pnpm pdf:setup
pnpm pdf:export
```
