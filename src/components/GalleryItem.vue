<template>
  <a
    class="gallery-item"
    :href="imageSrc"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="ariaLabel"
  >
    <img :src="imageSrc" :alt="alt" loading="lazy" decoding="async">
    <span class="gallery-item-action" aria-hidden="true">{{ actionLabel }}</span>
  </a>
</template>

<script setup>
defineProps({
  imageSrc: String,
  alt: String,
  ariaLabel: String,
  actionLabel: String
})
</script>
