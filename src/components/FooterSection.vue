<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale, messages } = useI18n()

const msg = computed(() => (messages.value[locale.value] as any).footer)
</script>

<template>
  <footer id="contact" class="bg-slate-900 text-white py-16 md:py-20">
    <div class="section-container">
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
        <!-- 品牌信息 -->
        <div class="lg:col-span-1">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center">
              <div class="i-carbon-chat text-white text-xl" />
            </div>
            <span class="text-xl font-bold">AI Chat</span>
          </div>
          <p class="text-gray-400 leading-relaxed">
            {{ msg.tagline }}
          </p>
        </div>

        <!-- 产品 -->
        <div>
          <h4 class="text-sm font-semibold text-white uppercase tracking-wider mb-4">{{ msg.product }}</h4>
          <ul class="space-y-3">
            <li v-for="(link, i) in msg.productLinks" :key="i">
              <a :href="i === 0 ? '#features' : i === 1 ? '#demo' : '#'" class="text-gray-400 hover:text-white transition-colors">{{ link }}</a>
            </li>
          </ul>
        </div>

        <!-- 文档 -->
        <div>
          <h4 class="text-sm font-semibold text-white uppercase tracking-wider mb-4">{{ msg.docs }}</h4>
          <ul class="space-y-3">
            <li v-for="(link, i) in msg.docLinks" :key="i">
              <a href="#" class="text-gray-400 hover:text-white transition-colors">{{ link }}</a>
            </li>
          </ul>
        </div>

        <!-- 联系 -->
        <div>
          <h4 class="text-sm font-semibold text-white uppercase tracking-wider mb-4">{{ msg.contactUs }}</h4>
          <ul class="space-y-3">
            <li class="flex items-center gap-2 text-gray-400">
              <div class="i-carbon-email" />
              <span>zyk0925@gmail.com</span>
            </li>
            <li class="flex items-center gap-2 text-gray-400">
              <div class="i-carbon-logo-github" />
              <a href="https://github.com/m2lan" target="_blank" class="hover:text-white transition-colors">GitHub</a>
            </li>
          </ul>
        </div>
      </div>

      <!-- 底部版权 -->
      <div class="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p class="text-gray-500 text-sm">
          {{ msg.copyright }}
        </p>
        <div class="flex gap-6">
          <a href="#" class="text-gray-500 hover:text-white text-sm transition-colors">{{ msg.privacy }}</a>
          <a href="#" class="text-gray-500 hover:text-white text-sm transition-colors">{{ msg.terms }}</a>
        </div>
      </div>
    </div>
  </footer>
</template>
