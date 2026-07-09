<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { setLocale } from '../i18n'

const { t, locale } = useI18n()

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

function handleScroll() {
  isScrolled.value = window.scrollY > 80
}

function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
    isMobileMenuOpen.value = false
  }
}

function toggleLocale() {
  setLocale(locale.value === 'zh-CN' ? 'en' : 'zh-CN')
}

function dispatchOpenChat() {
  window.dispatchEvent(new CustomEvent('open-chat'))
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="isScrolled ? 'glass shadow-md' : 'bg-transparent'"
  >
    <div class="section-container flex items-center justify-between h-16 md:h-20">
      <!-- Logo -->
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center">
          <div class="i-carbon-chat text-white text-xl" />
        </div>
        <span
          class="text-xl font-bold transition-colors duration-300"
          :class="isScrolled ? 'text-gray-900' : 'text-white'"
        >
          AI Chat
        </span>
      </div>

      <!-- Desktop Nav -->
      <nav class="hidden md:flex items-center gap-8">
        <button
          v-for="item in [
            { label: t('nav.features'), id: 'features' },
            { label: t('nav.demo'), id: 'demo' },
            { label: t('nav.contact'), id: 'contact' },
          ]"
          :key="item.id"
          class="text-sm font-medium transition-colors duration-300 hover:text-brand-500 cursor-pointer"
          :class="isScrolled ? 'text-gray-600' : 'text-white/90'"
          @click="scrollToSection(item.id)"
        >
          {{ item.label }}
        </button>
        <button
          class="text-sm font-medium transition-colors duration-300 hover:text-brand-500 cursor-pointer px-2"
          :class="isScrolled ? 'text-gray-600' : 'text-white/90'"
          @click="toggleLocale"
        >
          {{ locale === 'zh-CN' ? 'EN' : '中文' }}
        </button>
        <button class="btn-primary text-sm! px-5! py-2!" @click="dispatchOpenChat">
          {{ t('nav.getStarted') }}
        </button>
      </nav>

      <!-- Mobile Menu Button -->
      <button
        class="md:hidden p-2 rounded-lg transition-colors cursor-pointer"
        :class="isScrolled ? 'text-gray-600 hover:bg-gray-100' : 'text-white hover:bg-white/10'"
        @click="isMobileMenuOpen = !isMobileMenuOpen"
      >
        <div v-if="!isMobileMenuOpen" class="i-carbon-menu text-2xl" />
        <div v-else class="i-carbon-close text-2xl" />
      </button>
    </div>

    <!-- Mobile Menu -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      leave-active-class="transition-all duration-200 ease-in"
      enter-from-class="opacity-0 -translate-y-2"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="isMobileMenuOpen"
        class="md:hidden glass border-t border-gray-100"
      >
        <div class="px-6 py-4 space-y-3">
          <button
            v-for="item in [
              { label: t('nav.features'), id: 'features' },
              { label: t('nav.demo'), id: 'demo' },
              { label: t('nav.contact'), id: 'contact' },
            ]"
            :key="item.id"
            class="block w-full text-left px-4 py-2.5 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
            @click="scrollToSection(item.id)"
          >
            {{ item.label }}
          </button>
          <button
            class="block w-full text-left px-4 py-2.5 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
            @click="toggleLocale"
          >
            {{ locale === 'zh-CN' ? 'English' : '中文' }}
          </button>
          <button class="btn-primary w-full text-sm!" @click="dispatchOpenChat">
            {{ t('nav.getStarted') }}
          </button>
        </div>
      </div>
    </Transition>
  </header>
</template>
