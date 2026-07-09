<script setup lang="ts">
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import FeatureSection from './components/FeatureSection.vue'
import DemoSection from './components/DemoSection.vue'
import FooterSection from './components/FooterSection.vue'
import { useScrollAnimation } from './composables/useScrollAnimation'

useScrollAnimation()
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
  </div>
</template>
