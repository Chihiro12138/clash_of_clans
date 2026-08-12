<template>
  <header class="site-header">
    <nav class="site-nav" :aria-label="copy.nav.ariaLabel">
      <a class="brand" href="#top" :aria-label="copy.nav.homeAriaLabel">
        <span aria-hidden="true">⚔️</span>
        <span>{{ copy.nav.brand }}</span>
      </a>

      <div class="nav-links">
        <a v-for="item in copy.nav.items" :key="item.href" :href="item.href">{{ item.label }}</a>
      </div>

      <a class="nav-play-button" href="https://supercell.com/en/games/clashofclans/" target="_blank" rel="noopener noreferrer">
        {{ copy.nav.playFree }}
      </a>
    </nav>
  </header>
</template>

<script setup>
import copy from '../locales/zh-CN.json'
</script>
