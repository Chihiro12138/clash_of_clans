<template>
  <NavBar />
  <main>
    <HeroSection />
    <RosterSection />
    <SpellsSection />
    <DefensesSection />
    <FeaturesSection />
    <TimelineSection />
    <DownloadSection />
  </main>
  <FooterSection />
</template>

<script setup>
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import RosterSection from './components/RosterSection.vue'
import SpellsSection from './components/SpellsSection.vue'
import DefensesSection from './components/DefensesSection.vue'
import FeaturesSection from './components/FeaturesSection.vue'
import TimelineSection from './components/TimelineSection.vue'
import DownloadSection from './components/DownloadSection.vue'
import FooterSection from './components/FooterSection.vue'
</script>
