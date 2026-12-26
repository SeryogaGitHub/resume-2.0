<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';

import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import OpenProjects from '@/components/OpenProjects.vue';
import ProjectsDetail from '@/components/projects/ProjectsDetail.vue';
import NotFoundView from '@/views/NotFoundView.vue';

import { projects } from '@/data/projects';
import { useSeo } from '@/composables/useSeo';

const route = useRoute();

// Поточний проєкт
const project = computed(() => {
  return projects.find(item =>
    String(item.id) === String(route.params.id)
  );
});

// Зображення проєктів
const projectImages = import.meta.glob(
  '@/assets/image/projects-page/*.{jpg,jpeg,png,webp,avif}',
  {
    eager: true,
    query: '?url',
    import: 'default'
  }
);

// Зображення поточного проєкту
const projectImage = computed(() => {
  const image = project.value?.image;

  return image
    ? projectImages[`/src/assets/image/projects-page/${image}`]
    : undefined;
});

// SEO
useSeo('project', {
  project,

  title: () => project.value?.seo?.title,

  description: () => project.value?.seo?.description,

  image: projectImage
});
</script>

<template>
  <NotFoundView v-if="!project" />

  <div v-else class="page">
    <Header />

    <main class="main-content">
      <ProjectsDetail :project="project" />

      <OpenProjects />
    </main>

    <Footer />
  </div>
</template>