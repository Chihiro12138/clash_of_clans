<template>
  <section id="history" class="section timeline-section" aria-labelledby="timeline-title">
    <div class="page-container">
      <header class="section-heading">
        <p class="eyebrow">{{ copy.timeline.eyebrow }}</p><h2 id="timeline-title">{{ copy.timeline.title }}</h2><p>{{ copy.timeline.description }}</p>
      </header>
      <ol class="timeline-list">
        <li v-for="milestone in copy.timeline.items" :key="milestone.th" class="timeline-item" :style="{ '--milestone-color': milestone.color }">
          <span class="timeline-marker" aria-hidden="true"></span>
          <article class="timeline-card"><h3>{{ milestone.th }}</h3><p class="timeline-year">{{ milestone.year }}</p><p>{{ milestone.unlock }}</p></article>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup>
import copy from '../locales/zh-CN.json'
</script>
