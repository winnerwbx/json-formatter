# JSON Formatter 应用部署指南

## 📦 包含的文件

压缩包包含以下关键内容：

- **源代码**：完整的 Next.js + TypeScript 项目
- **国际化文件**：英文、简体中文、繁体中文支持
- **UI 组件**：shadcn/ui 组件库
- **配置文件**：Next.js、TypeScript、ESLint 等配置
- **依赖文件**：package.json 和 pnpm-lock.yaml

## 🚀 快速部署

### 1. 解压文件

```bash
tar -xzf json-formatter-app.tar.gz
cd projects
```

### 2. 安装依赖

```bash
# 使用 pnpm 安装依赖（推荐）
pnpm install
```

### 3. 启动开发服务器

```bash
# 使用 coze CLI 启动开发环境
coze dev
```

应用将在 http://localhost:5000 上运行

### 4. 构建生产版本

```bash
# 构建项目
coze build

# 启动生产服务器
coze start
```

## 📋 系统要求

- Node.js 24+
- pnpm 8+
- 现代浏览器（支持 Monaco Editor）

## 🔧 环境变量

无需配置环境变量，应用开箱即用。

## 🌐 功能特性

- ✅ JSON 格式化和压缩
- ✅ 查找替换功能
- ✅ 转义字符处理（定向和全部）
- ✅ Python Dict ↔ JSON 互转
- ✅ 单引号转双引号
- ✅ 历史记录保存和回溯
- ✅ 国际化支持（英文、简体中文、繁体中文）
- ✅ 自动语言检测
- ✅ 深色模式编辑器

## 📁 项目结构

```
projects/
├── src/
│   ├── app/           # Next.js App Router 页面
│   │   ├── page.tsx   # 主页面
│   │   └── layout.tsx # 根布局
│   ├── components/    # React 组件
│   │   ├── ui/        # shadcn/ui 组件
│   │   └── LanguageSelector.tsx  # 语言选择器
│   ├── i18n/          # 国际化配置
│   │   ├── index.ts   # i18n 工具函数
│   │   └── locales/   # 语言包
│   │       ├── en.ts
│   │       ├── zh-CN.ts
│   │       └── zh-TW.ts
│   ├── hooks/         # React Hooks
│   └── lib/           # 工具函数
├── public/            # 静态资源
├── package.json       # 项目配置
├── pnpm-lock.yaml     # 依赖锁定文件
├── .coze              # Coze CLI 配置
└── next.config.ts     # Next.js 配置
```

## 🛠️ 自定义配置

### 修改默认端口

编辑 `.coze` 文件，修改 `run` 命令中的端口：

```toml
[dev]
run = ["pnpm", "dev", "--port", "5000", "--host"]
```

### 添加新的语言支持

1. 在 `src/i18n/locales/` 创建新的语言文件
2. 在 `src/i18n/index.ts` 中注册新语言
3. 更新 `Locale` 类型定义

### 修改编辑器主题

编辑 `src/app/page.tsx`，修改 Monaco Editor 的 `theme` 属性：

```typescript
<Editor
  theme="vs-light"  // 改为浅色主题
  // ...
/>
```

## 🔒 注意事项

1. **Node.js 版本**：确保使用 Node.js 24 或更高版本
2. **包管理器**：必须使用 pnpm，不要使用 npm 或 yarn
3. **端口冲突**：确保 5000 端口未被占用
4. **浏览器兼容性**：建议使用 Chrome、Firefox、Edge 等现代浏览器

## 📝 技术栈

- **框架**：Next.js 16 (App Router)
- **语言**：TypeScript 5
- **UI 库**：shadcn/ui (Radix UI + Tailwind CSS)
- **编辑器**：Monaco Editor
- **包管理**：pnpm
- **构建工具**：Coze CLI

## 🤝 支持与反馈

如有问题或建议，请通过以下方式联系：

- 查看项目 README.md
- 检查控制台错误信息
- 确认依赖是否正确安装

## 📜 许可证

本项目基于 Coze Code 创建和使用。

---

**最后更新**：2025-01-22
**版本**：1.0.0
