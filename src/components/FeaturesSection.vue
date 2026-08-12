<template>
  <section id="features" class="section features-section" aria-labelledby="features-title">
    <div class="page-container">
      <header class="section-heading">
        <p class="eyebrow">{{ copy.features.eyebrow }}</p><h2 id="features-title">{{ copy.features.title }}</h2><p>{{ copy.features.description }}</p>
      </header>
      <div class="features-grid"><FeatureCard v-for="feature in copy.features.items" :key="feature.title" v-bind="feature" /></div>
    </div>
  </section>
</template>

<script setup>
import FeatureCard from './FeatureCard.vue'
import copy from '../locales/zh-CN.json'
</script>
