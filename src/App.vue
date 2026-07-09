<script setup lang="ts">
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import FeatureSection from './components/FeatureSection.vue'
import DemoSection from './components/DemoSection.vue'
import FooterSection from './components/FooterSection.vue'
import { useScrollAnimation } from './composables/useScrollAnimation'
import { AiChatWidget } from '@agentx/ai-chat-widget'
import '@agentx/ai-chat-widget/style.css'
import type { ChatWidgetConfig } from '@agentx/ai-chat-widget'
import { createOpenAIAdapter } from './adapters/openai-adapter'

useScrollAnimation()

const chatConfig: ChatWidgetConfig = {
  api: createOpenAIAdapter({
    baseUrl: import.meta.env.VITE_CHAT_API_URL || '/api/v1/chat',
    model: 'glm-4.1v-thinking-flash',
  }),
  assistantName: 'AI 助手',
  welcomeMessage: '你好！有什么可以帮你的？',
  streaming: true,
  quickActions: [
    { label: '介绍一下自己', prompt: '请介绍一下你自己' },
    { label: '帮我写代码', prompt: '帮我写一段代码' }
  ]
}
</script>

<template>
  <div class="min-h-screen">
    <NavBar />
    <main>
      <HeroSection />
      <FeatureSection />
      <DemoSection />
    </main>
    <FooterSection />
    <AiChatWidget :config="chatConfig" />
  </div>
</template>
