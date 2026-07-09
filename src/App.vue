<script setup lang="ts">
import { computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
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

const { t, locale } = useI18n()

const chatConfig = computed<ChatWidgetConfig>(() => ({
  api: createOpenAIAdapter({
    baseUrl: import.meta.env.VITE_CHAT_API_URL || '/api/v1/chat',
    model: 'glm-4.1v-thinking-flash',
  }),
  assistantName: t('chat.assistantName'),
  welcomeMessage: t('chat.welcomeMessage'),
  streaming: true,
  quickActions: t('chat.quickActions') as ChatWidgetConfig['quickActions'],
}))

// 动态更新 <html lang> 和 <title>
watch(locale, (val) => {
  document.documentElement.lang = val
  document.title = t('meta.title')
}, { immediate: true })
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
