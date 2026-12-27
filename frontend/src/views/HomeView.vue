<script setup>
import Header from '@/components/Header.vue';
import TopSection from '@/components/home/TopSection.vue';
import ProjectsSection from '@/components/home/ProjectsSection.vue';
import SkillsSection from '@/components/home/SkillsSection.vue';
import ExperienceSection from '@/components/home/ExperienceSection.vue';
import Footer from '@/components/Footer.vue';
import WhoIAm from '@/components/home/WhoIAm.vue';
import FAQSection from '@/components/home/FAQSection.vue';

import { projects } from '@data/projects';
import { faqSection } from '@data/faqSection.js';
import { skills, skillsSection } from '@data/skills.js';

import { useSeo } from '@/composables/useSeo';

useSeo('home', {
  faq: faqSection.items,
  faqTitle: faqSection.title
});
</script>

<template>
  <div class="page home">
    <Header />

    <main class="main-content">
      <TopSection />
      <WhoIAm />
      <ExperienceSection />

      <ProjectsSection :projects="projects" />

      <FAQSection />

      <SkillsSection
        :skills="skills"
        :skills-section="skillsSection"
      />
    </main>

    <Footer />
  </div>
</template>
