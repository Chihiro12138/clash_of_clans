<template>
  <section class="download-section" aria-labelledby="download-title">
    <img class="download-background" src="https://images.unsplash.com/photo-1514539079130-25950c84af65?w=1600&h=600&fit=crop&auto=format" :alt="copy.download.backgroundAlt">
    <div class="download-glow" aria-hidden="true"></div>
    <div class="download-content page-container">
      <span class="download-sword" aria-hidden="true">⚔️</span>
      <h2 id="download-title" class="gold-shimmer">{{ copy.download.title }}</h2>
      <p><template v-for="(line, index) in descriptionLines" :key="line">{{ line }}<br v-if="index < descriptionLines.length - 1"></template></p>
      <div class="download-actions">
        <a class="button button-primary button-glow button-large" href="https://apps.apple.com/app/clash-of-clans/id529479190" target="_blank" rel="noopener noreferrer">📱&nbsp; {{ copy.download.apple }}</a>
        <a class="button button-secondary button-large" href="https://play.google.com/store/apps/details?id=com.supercell.clashofclans" target="_blank" rel="noopener noreferrer">🤖&nbsp; {{ copy.download.google }}</a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import copy from '../locales/zh-CN.json'

const descriptionLines = computed(() => copy.download.description.split('\n'))
</script>
