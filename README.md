# AI Chat Example

基于 `@agentx/ai-chat-widget` 的示例项目，展示如何快速集成 AI 对话组件到 Vue 3 应用。

## 技术栈

- Vue 3 + TypeScript
- Vite 6
- UnoCSS
- @agentx/ai-chat-widget

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 集成 AI Chat Widget

```vue
<script setup>
import { AiChatWidget, createChatServiceAdapter } from '@agentx/ai-chat-widget'
import '@agentx/ai-chat-widget/style.css'

const config = {
  api: createChatServiceAdapter({ baseUrl: 'http://localhost:8084' }),
  assistantName: 'AI 助手'
}
</script>

<template>
  <AiChatWidget :config="config" />
</template>
```

## 环境变量

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `VITE_CHAT_API_URL` | Chat 服务地址 | `http://localhost:8084` |

复制 `.env.example` 为 `.env` 进行配置。

## 项目结构

```
src/
├── components/
│   ├── NavBar.vue          # 导航栏
│   ├── HeroSection.vue     # Hero 区域
│   ├── FeatureSection.vue  # 功能特性
│   ├── DemoSection.vue     # 演示区域
│   └── FooterSection.vue   # 页脚
├── composables/
│   └── useScrollAnimation.ts
├── App.vue
├── main.ts
└── style.css
```

## License

MIT
