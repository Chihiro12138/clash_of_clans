<template>
  <section class="intro" id="intro">
    <h2 class="section-title">{{ copy.intro.title }}</h2>
    <div class="intro-content">
      <div class="intro-text">
        <p v-for="paragraph in copy.intro.paragraphs" :key="paragraph">{{ paragraph }}</p>
      </div>
      <div class="intro-image">
        <img
          :src="introImage"
          :alt="copy.intro.imageAlt"
          loading="lazy"
          decoding="async"
        >
      </div>
    </div>
  </section>
</template>

<script setup>
import introImage from '../assets/images/clash-of-clans/intro-village.jpg'
import copy from '../locales/zh-CN.json'
</script>
