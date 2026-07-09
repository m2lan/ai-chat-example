<script setup lang="ts">
import { watch, ref, onMounted, onUnmounted } from 'vue'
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

const { t, locale, messages } = useI18n()

// adapter 只创建一次，不随 locale 变化
const adapter = createOpenAIAdapter({
  baseUrl: import.meta.env.VITE_CHAT_API_URL || '/api/v1/chat',
  model: 'glm-4.1v-thinking-flash',
})

function buildChatConfig(): ChatWidgetConfig {
  const cm = messages.value[locale.value] as any
  return {
    api: adapter,
    assistantName: cm.chat.assistantName,
    welcomeMessage: cm.chat.welcomeMessage,
    streaming: true,
    quickActions: cm.chat.quickActions,
  }
}

const chatConfig = ref<ChatWidgetConfig>(buildChatConfig())

// 控制聊天窗口开关
const chatOpen = ref(false)

function onOpenChat() {
  chatOpen.value = true
}

onMounted(() => {
  window.addEventListener('open-chat', onOpenChat)
})

onUnmounted(() => {
  window.removeEventListener('open-chat', onOpenChat)
})

// locale 变化时只更新 i18n 相关字段，不重建整个 config
watch(locale, () => {
  const cm = messages.value[locale.value] as any
  chatConfig.value = {
    ...chatConfig.value,
    assistantName: cm.chat.assistantName,
    welcomeMessage: cm.chat.welcomeMessage,
    quickActions: cm.chat.quickActions,
  }
  document.documentElement.lang = locale.value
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
    <AiChatWidget v-model="chatOpen" :config="chatConfig" />
  </div>
</template>
