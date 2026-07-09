<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale, messages } = useI18n()

const msg = computed(() => (messages.value[locale.value] as any).features)

const icons = ['i-carbon-flash', 'i-carbon-flow-stream', 'i-carbon-link', 'i-carbon-document-attachment', 'i-carbon-session-border-control', 'i-carbon-code']
const colors = ['text-amber-500', 'text-blue-500', 'text-violet-500', 'text-emerald-500', 'text-rose-500', 'text-cyan-500']
const bgs = ['bg-amber-50', 'bg-blue-50', 'bg-violet-50', 'bg-emerald-50', 'bg-rose-50', 'bg-cyan-50']

const features = computed(() => {
  return msg.value.items.map((item: { title: string; description: string }, i: number) => ({
    ...item,
    icon: icons[i],
    color: colors[i],
    bg: bgs[i],
  }))
})
</script>

<template>
  <section id="features" class="py-24 md:py-32 bg-white">
    <div class="section-container">
      <!-- 标题 -->
      <div class="text-center max-w-3xl mx-auto mb-16 fade-in-up">
        <span class="inline-block px-4 py-1.5 bg-brand-50 text-brand-600 rounded-full text-sm font-medium mb-4">
          {{ msg.badge }}
        </span>
        <h2 class="heading-2 text-gray-900 mb-4">
          {{ msg.title }}
        </h2>
        <p class="text-lg text-gray-600">
          {{ msg.subtitle }}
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
