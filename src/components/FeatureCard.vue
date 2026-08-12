<template>
  <article class="feature-card">
    <span class="feature-icon" aria-hidden="true">{{ icon }}</span>
    <h3>{{ title }}</h3>
    <span class="feature-stat">{{ stat }}</span>
    <p>{{ description }}</p>
  </article>
</template>

<script setup>
defineProps({
  icon: { type: String, required: true },
  title: { type: String, required: true },
  stat: { type: String, required: true },
  description: { type: String, required: true }
})
</script>
