<template>
  <section class="gallery" id="gallery">
    <h2 class="section-title">{{ copy.gallery.title }}</h2>
    <div class="gallery-grid">
      <GalleryItem
        v-for="image in images"
        :key="image.alt"
        :image-src="image.src"
        :alt="image.alt"
        :aria-label="image.ariaLabel"
        :action-label="copy.gallery.viewFullSize"
      />
    </div>
  </section>
</template>

<script setup>
import GalleryItem from './GalleryItem.vue'
import galleryVillage from '../assets/images/clash-of-clans/gallery-village.jpg'
import galleryBuilding from '../assets/images/clash-of-clans/gallery-building.jpg'
import galleryBarbarians from '../assets/images/clash-of-clans/gallery-barbarians.jpg'
import galleryBattlefield from '../assets/images/clash-of-clans/gallery-battlefield.jpg'
import galleryPeka from '../assets/images/clash-of-clans/gallery-peka.jpg'
import galleryArcher from '../assets/images/clash-of-clans/gallery-archer.jpg'
import copy from '../locales/zh-CN.json'

const images = copy.gallery.images.map((image, index) => ({
  ...image,
  src: [
    galleryVillage,
    galleryBuilding,
    galleryBarbarians,
    galleryBattlefield,
    galleryPeka,
    galleryArcher
  ][index]
}))
</script>
