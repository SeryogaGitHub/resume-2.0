<script setup>
import {ref, computed, watch} from 'vue';
import { useI18n } from 'vue-i18n';

import Accordion from '@/components/Accordion.vue';
import { faqSection } from '@data/faqSection.js';

const { locale } = useI18n();

const content = computed(() => ({
  title: faqSection.title[locale.value],
  subtitle: faqSection.subtitle[locale.value],

  items: faqSection.items.map(item => ({
    id: item.id,
    title: item.title[locale.value],
    description: item.description[locale.value]
  }))
}));

const openedId = ref(null);

const toggleAccordion = id => {
  openedId.value = openedId.value === id
    ? null
    : id;
};

watch(locale, () => {
  openedId.value = null;
});
</script>

<template>
  <section id="faq" class="faq-section section">
    <div class="center">
      <h2
        :key="locale"
        v-gsap-text="{
          opacity: 0,
          y: 20,
          duration: 0.3,
          stagger: 0.2,
          delay: 1,
          ease: 'power3.out'
        }"
      >
        {{ content.title }}
      </h2>

      <div class="wrap-accordion-list">
        <div class="left">
          <div class="image">
            <img
                src="@img/index-page/faq-section/faq-section.jpg"
                loading="lazy"
                :alt="content.title + '-image'"
                v-gsap
            >

            <p v-gsap class="h4 mt-24 mb-0">
              {{ content.subtitle }}
            </p>
          </div>
        </div>

        <div class="accordion-list">
          <Accordion
            v-for="item in content.items"
            :key="`${locale}-${item.id}`"
            v-gsap
            :title="item.title"
            :is-open="openedId === item.id"
            @toggle="toggleAccordion(item.id)"
          >
            <p>
              {{ item.description }}
            </p>
          </Accordion>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>

</style>
