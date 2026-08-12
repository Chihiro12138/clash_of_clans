<template>
  <section id="defenses" class="section defenses-section" aria-labelledby="defenses-title">
    <div class="page-container">
      <header class="section-heading">
        <p class="eyebrow">{{ copy.defenses.eyebrow }}</p><h2 id="defenses-title">{{ copy.defenses.title }}</h2><p>{{ copy.defenses.description }}</p>
      </header>
      <div class="defenses-grid">
        <button v-for="defense in copy.defenses.items" :key="defense.name" class="defense-card" :class="{ 'is-expanded': expandedDefense === defense.name }" :style="{ '--defense-color': defense.color }" type="button" :aria-expanded="expandedDefense === defense.name" :aria-controls="`${defense.id}-details`" @click="toggleDefense(defense.name)">
          <span class="defense-summary">
            <span><strong>{{ defense.name }}</strong><small>{{ copy.defenses.level }} {{ defense.level }}</small></span>
            <span class="defense-dps"><b>{{ defense.dps }}</b> {{ copy.defenses.damage }}</span>
          </span>
          <span v-if="expandedDefense === defense.name" :id="`${defense.id}-details`" class="defense-details"><span>{{ defense.description }}</span><span>🎯 {{ copy.defenses.range }}：{{ defense.range }}</span></span>
        </button>
      </div>
      <p class="interaction-hint">{{ copy.defenses.hint }}</p>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import copy from '../locales/zh-CN.json'

const expandedDefense = ref(null)
function toggleDefense(name) { expandedDefense.value = expandedDefense.value === name ? null : name }
</script>
