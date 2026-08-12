<template>
  <section class="section spells-section" aria-labelledby="spells-title">
    <div class="page-container">
      <header class="section-heading section-heading-compact">
        <p class="eyebrow">{{ copy.spells.eyebrow }}</p><h2 id="spells-title">{{ copy.spells.title }}</h2>
      </header>
      <div class="spells-grid">
        <article v-for="spell in copy.spells.items" :key="spell.name" class="spell-card" :style="{ '--spell-color': spell.color }">
          <span class="spell-icon" aria-hidden="true">{{ spell.icon }}</span><h3>{{ spell.name }}</h3><p>{{ spell.effect }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import copy from '../locales/zh-CN.json'
</script>
