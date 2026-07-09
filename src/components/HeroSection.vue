<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale, messages } = useI18n()

const msg = computed(() => (messages.value[locale.value] as any).hero)

function scrollToDemo() {
  document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section class="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-brand-800 via-brand-700 to-brand-500">
    <!-- 背景装饰 -->
    <div class="absolute inset-0 grid-dots opacity-30" />

    <!-- 光斑装饰 -->
    <div class="absolute top-20 right-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-float-slow" />
    <div class="absolute bottom-20 left-10 w-96 h-96 bg-violet-400/15 rounded-full blur-3xl animate-float-reverse" />
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-400/10 rounded-full blur-3xl animate-float-delayed" />

    <div class="section-container relative z-10 py-24 md:py-32">
      <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <!-- 左侧文案 -->
        <div class="text-center lg:text-left">
          <div class="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 rounded-full mb-6 backdrop-blur-sm">
            <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span class="text-sm text-white/90">{{ msg.badge }}</span>
          </div>

          <h1 class="heading-1 text-white mb-6">
            {{ msg.titleLine1 }}
            <br />
            <span class="gradient-text">{{ msg.titleLine2 }}</span>
          </h1>

          <p class="text-lg md:text-xl text-white/80 mb-8 max-w-xl mx-auto lg:mx-0">
            {{ msg.description }}
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button class="btn-primary bg-white! text-brand-700! hover:bg-gray-100! text-lg! px-8! py-3!">
              <span class="i-carbon-logo-github mr-2" />
              {{ msg.viewSource }}
            </button>
            <button
              class="btn-outline border-white! text-white! hover:bg-white! hover:text-brand-700! text-lg! px-8! py-3!"
              @click="scrollToDemo"
            >
              <span class="i-carbon-play mr-2" />
              {{ msg.liveDemo }}
            </button>
          </div>

          <!-- 特性标签 -->
          <div class="flex flex-wrap gap-3 mt-10 justify-center lg:justify-start">
            <span
              v-for="tag in msg.tags"
              :key="tag"
              class="px-3 py-1 bg-white/10 rounded-full text-sm text-white/80 backdrop-blur-sm"
            >
              {{ tag }}
            </span>
          </div>
        </div>

        <!-- 右侧代码预览 -->
        <div class="hidden lg:block">
          <div class="bg-slate-900/80 rounded-2xl p-6 backdrop-blur-sm border border-white/10 shadow-2xl">
            <div class="flex items-center gap-2 mb-4">
              <span class="w-3 h-3 rounded-full bg-red-400" />
              <span class="w-3 h-3 rounded-full bg-yellow-400" />
              <span class="w-3 h-3 rounded-full bg-green-400" />
              <span class="ml-auto text-xs text-gray-500">App.vue</span>
            </div>
            <pre class="text-sm font-mono overflow-x-auto"><code class="text-gray-300"><span class="text-violet-400">&lt;script</span> <span class="text-green-400">setup</span> <span class="text-green-400">lang=</span><span class="text-yellow-300">"ts"</span><span class="text-violet-400">&gt;</span>
<span class="text-blue-400">import</span> { <span class="text-orange-300">AiChatWidget</span>, <span class="text-orange-300">createAgentxAdapter</span> } <span class="text-blue-400">from</span>
  <span class="text-yellow-300">'@agentx/ai-chat-widget'</span>
<span class="text-blue-400">import</span> <span class="text-yellow-300">'@agentx/ai-chat-widget/style.css'</span>

<span class="text-blue-400">const</span> <span class="text-orange-300">config</span> = {
  <span class="text-green-400">api</span>: <span class="text-orange-300">createAgentxAdapter</span>({
    <span class="text-green-400">baseUrl</span>: <span class="text-yellow-300">'/api'</span>
  }),
  <span class="text-green-400">assistantName</span>: <span class="text-yellow-300">'AI Assistant'</span>
}
<span class="text-violet-400">&lt;/script&gt;</span>

<span class="text-violet-400">&lt;template&gt;</span>
  <span class="text-violet-400">&lt;<span class="text-orange-300">AiChatWidget</span></span> <span class="text-green-400">:config</span>=<span class="text-yellow-300">"config"</span> <span class="text-violet-400">/&gt;</span>
<span class="text-violet-400">&lt;/template&gt;</span></code></pre>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部渐变遮罩 -->
    <div class="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
  </section>
</template>
