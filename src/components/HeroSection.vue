<template>
  <section id="top" class="hero" aria-labelledby="hero-title">
    <img class="hero-background" src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&h=900&fit=crop&auto=format" :alt="copy.hero.backgroundAlt">
    <div class="hero-glow" aria-hidden="true"></div>
    <div class="hero-content page-container">
      <p class="eyebrow hero-eyebrow">⚔️&nbsp;&nbsp;{{ copy.hero.eyebrow }}</p>
      <h1 id="hero-title"><span class="gold-shimmer">{{ copy.hero.titleStart }}</span><span>{{ copy.hero.titleEnd }}</span></h1>
      <p class="hero-description">{{ copy.hero.description }}</p>
      <div class="hero-actions">
        <a class="button button-primary button-glow" href="https://apps.apple.com/app/clash-of-clans/id529479190" target="_blank" rel="noopener noreferrer">📱&nbsp; {{ copy.hero.download }}</a>
        <a class="button button-secondary" href="#features">{{ copy.hero.explore }}</a>
      </div>
      <dl class="hero-stats">
        <div v-for="stat in copy.hero.stats" :key="stat.value" class="hero-stat">
          <dt class="gold-shimmer">{{ stat.value }}</dt><dd>{{ stat.label }}</dd><small>{{ stat.detail }}</small>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup>
import copy from '../locales/zh-CN.json'
</script>
