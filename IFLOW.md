# 项目概述

本项目是一个基于 Vant4 和 Vue 3.2 的移动端 UI 组件库使用示例。它演示了如何在 Vue 3 项目中集成和使用 Vant 组件库，并包含了基本的路由配置、状态管理和一些常见的页面组件。

主要技术栈包括：

*   **Vue 3**: 渐进式 JavaScript 框架，用于构建用户界面。
*   **Vant 4**: 轻量、可靠的移动端 Vue 组件库。
*   **Vue Router 4**: Vue.js 的官方路由管理器。
*   **Pinia**: Vue 的轻量级状态管理库。
*   **Vite**: 下一代前端构建工具，提供快速的开发体验。
*   **TypeScript**: JavaScript 的超集，添加了静态类型定义。
*   **Sass**: CSS 预处理器，用于更强大的样式编写。

项目结构采用了典型的 Vue 项目组织方式，`src` 目录包含了主要的源代码，`views` 目录存放页面级组件，`components` 目录存放可复用的 UI 组件，`routers` 目录配置路由，`stores` 目录管理应用状态。

# 构建和运行

## 环境准备

确保已安装 Node.js (推荐 LTS 版本) 和包管理器 pnpm。

## 安装依赖

```bash
pnpm install
```

## 开发

启动开发服务器：

```bash
# 启动开发服务器 (默认模式)
pnpm run dev

# 或者使用别名
pnpm run start

# 启动开发服务器 (development 模式)
pnpm run dev:dev
```

## 构建

构建生产版本：

```bash
# 构建生产版本
pnpm run build

# 构建 development 版本
pnpm run build:dev

# 构建 test 版本
pnpm run build:test

# 构建 production 版本
pnpm run build:pro
```

## 预览

本地预览构建后的文件：

```bash
pnpm run preview
```

# 开发约定

## 代码风格

项目使用 TypeScript 进行类型检查，并通过 Vite 集成 Vue 3 的开发环境。Vant 组件通过 `unplugin-auto-import` 和 `unplugin-vue-components` 插件实现自动导入，无需手动注册。

## 路由

路由采用动态导入的方式，通过 `import.meta.glob` 自动扫描 `src/views` 目录下的 `.vue` 文件并生成路由配置。路由配置文件位于 `src/routers/index.ts`。

## 状态管理

项目使用 Pinia 作为状态管理库，相关代码位于 `src/stores` 目录。

## 样式

样式使用 Sass 编写，支持 scoped CSS 以避免样式污染。

## 目录结构

```
vant-home/
├── src/
│   ├── views/          # 页面组件
│   ├── components/     # 可复用组件
│   ├── routers/        # 路由配置
│   ├── stores/         # 状态管理
│   ├── utils/          # 工具函数
│   ├── mock/           # Mock 数据
│   ├── assets/         # 静态资源
│   ├── App.vue         # 根组件
│   └── main.ts         # 入口文件
├── public/             # 静态资源目录
├── dist/               # 构建输出目录
├── vite.config.ts      # Vite 配置文件
├── package.json        # 项目依赖和脚本
└── README.md           # 项目说明
```