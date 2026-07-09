<script setup lang="ts">
const features = [
  {
    icon: 'i-carbon-flash',
    title: '开箱即用',
    description: '一行代码集成到任何 Vue 3 项目，无需复杂配置，即装即用。',
    color: 'text-amber-500',
    bg: 'bg-amber-50',
  },
  {
    icon: 'i-carbon-flow-stream',
    title: '流式响应',
    description: '支持 SSE 流式输出，兼容 AgentX、Spring AI 等多种后端格式。',
    color: 'text-blue-500',
    bg: 'bg-blue-50',
  },
  {
    icon: 'i-carbon-link',
    title: '实体链接',
    description: '自动识别业务实体，支持自定义路由映射和点击回调。',
    color: 'text-violet-500',
    bg: 'bg-violet-50',
  },
  {
    icon: 'i-carbon-document-attachment',
    title: '文件上传',
    description: '支持图片粘贴、文件上传，自动检测后端 uploadFile 方法。',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
  },
  {
    icon: 'i-carbon-session-border-control',
    title: '会话管理',
    description: '内置 localStorage 持久化，支持多会话切换和历史记录。',
    color: 'text-rose-500',
    bg: 'bg-rose-50',
  },
  {
    icon: 'i-carbon-code',
    title: 'Headless 模式',
    description: '提供纯逻辑 Composables，完全自定义 UI，零样式侵入。',
    color: 'text-cyan-500',
    bg: 'bg-cyan-50',
  },
]
</script>

<template>
  <section id="features" class="py-24 md:py-32 bg-white">
    <div class="section-container">
      <!-- 标题 -->
      <div class="text-center max-w-3xl mx-auto mb-16 fade-in-up">
        <span class="inline-block px-4 py-1.5 bg-brand-50 text-brand-600 rounded-full text-sm font-medium mb-4">
          核心功能
        </span>
        <h2 class="heading-2 text-gray-900 mb-4">
          为什么选择 AI Chat Widget
        </h2>
        <p class="text-lg text-gray-600">
          专注于开发者体验和用户交互，提供企业级的 AI 对话解决方案
        </p>
      </div>

      <!-- 功能卡片网格 -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        <div
          v-for="(feature, index) in features"
          :key="feature.title"
          class="card p-6 md:p-8 group fade-in-up"
          :style="{ transitionDelay: `${index * 100}ms` }"
        >
          <div
            class="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
            :class="[feature.bg, feature.color]"
          >
            <div :class="feature.icon" class="text-2xl" />
          </div>
          <h3 class="text-lg font-semibold text-gray-900 mb-2">
            {{ feature.title }}
          </h3>
          <p class="text-gray-600 leading-relaxed">
            {{ feature.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
