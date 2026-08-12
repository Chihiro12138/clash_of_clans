<template>
  <footer class="site-footer">
    <div class="footer-content page-container">
      <div class="footer-brand"><span aria-hidden="true">⚔️</span> {{ copy.nav.brand }}</div>
      <p class="footer-legal">{{ copy.footer.copyright }}<br>{{ copy.footer.trademark }}</p>
      <nav class="footer-links" :aria-label="copy.footer.ariaLabel">
        <a href="https://supercell.com" target="_blank" rel="noopener noreferrer">{{ copy.footer.supercell }}</a>
        <a href="https://www.reddit.com/r/ClashOfClans/" target="_blank" rel="noopener noreferrer">{{ copy.footer.reddit }}</a>
        <a href="https://supercell.com/en/games/clashofclans/" target="_blank" rel="noopener noreferrer">{{ copy.footer.official }}</a>
      </nav>
    </div>
  </footer>
</template>

<script setup>
import copy from '../locales/zh-CN.json'
</script>
