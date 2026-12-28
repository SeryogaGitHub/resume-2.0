<script setup>
import { networks } from '@data/networks';
</script>

<template>
  <div class="network">
    <a
      v-for="item in networks"
      :key="item.title"
      :href="item.href"
      target="_blank"
      rel="noopener noreferrer"
      v-gsap-text="{
        opacity: 0,
        y: 30,
        duration: 0.3,
        stagger: 0.08,
        delay: 0.2,
        ease: 'power3.out'
      }"
    >
      {{ item.title }}
    </a>
  </div>
</template>

<style lang="scss" scoped>

</style>