<template>
  <section id="heroes" class="section roster-section" aria-labelledby="roster-title">
    <div class="page-container">
      <header class="section-heading">
        <p class="eyebrow">{{ copy.roster.eyebrow }}</p>
        <h2 id="roster-title">{{ copy.roster.title }}</h2>
        <p>{{ copy.roster.description }}</p>
      </header>

      <div class="tabs" role="tablist" :aria-label="copy.roster.ariaLabel">
        <button v-for="tab in copy.roster.tabs" :id="`${tab.id}-tab`" :key="tab.id" class="tab-button" :class="{ 'is-active': activeTab === tab.id }" type="button" role="tab" :aria-selected="activeTab === tab.id" :aria-controls="`${tab.id}-panel`" @click="activeTab = tab.id">
          {{ tab.label }}
        </button>
      </div>

      <div :id="`${activeTab}-panel`" class="roster-grid" role="tabpanel" :aria-labelledby="`${activeTab}-tab`">
        <article v-for="unit in activeUnits" :key="unit.name" class="roster-card">
          <div class="unit-icon" aria-hidden="true">{{ unit.icon }}</div>
          <div class="unit-content">
            <div class="unit-title-row">
              <div><h3>{{ unit.name }}</h3><p class="unit-role">{{ unit.role }}</p></div>
              <span class="unit-level">{{ copy.roster.level }} {{ unit.level }}</span>
            </div>
            <p class="unit-description">{{ unit.description }}</p>
            <dl class="unit-stats">
              <div><dt>{{ copy.roster.damage }}</dt><dd class="damage">{{ unit.dps }}</dd></div>
              <div><dt>{{ copy.roster.health }}</dt><dd class="health">{{ unit.hp }}</dd></div>
            </dl>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import copy from '../locales/zh-CN.json'

const activeTab = ref('heroes')
const activeUnits = computed(() => copy.roster[activeTab.value])
</script>
