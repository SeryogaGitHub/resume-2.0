<script setup>
import { ref, watch, nextTick, onBeforeUnmount } from 'vue';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

const props = defineProps({
  title: {
    type: String,
    required: true
  },

  isOpen: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['toggle']);

const content = ref(null);

let split = null;
let animation = null;
let runId = 0;

const destroy = () => {
  animation?.kill();
  split?.revert();

  animation = null;
  split = null;
};

watch(() => props.isOpen, async (value) => {
  const id = ++runId;

  destroy();

  if (!value) return;

  await nextTick();
  await document.fonts.ready;

  if (!props.isOpen || id !== runId || !content.value) return;

  const text = content.value.querySelector('.accordion-text p');

  if (!text) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  split = SplitText.create(text, {
    type: 'words,chars',
    tag: 'span',
    wordsClass: 'accordion-word',
    charsClass: 'accordion-char',
    aria: 'auto'
  });

  animation = gsap.fromTo(
    split.chars,
    {
      opacity: 0,
      y: 30,
      rotationX: 50,
      scale: 0.4
    },
    {
      opacity: 1,
      y: 0,
      rotationX: 0,
      scale: 1,
      duration: 0.3,
      ease: 'back.out(1.7)',
      stagger: 0.02
    }
  );
});

onBeforeUnmount(() => {
  runId++;
  destroy();
});
</script>

<template>
  <div class="accordion">
    <button
      type="button"
      class="accordion-header"
      :aria-expanded="isOpen"
      @click="emit('toggle')"
    >
      <span>{{ title }}</span>

      <span
        class="accordion-icon"
        :class="{ 'is-open': isOpen }"
        aria-hidden="true"
      >
        +
      </span>
    </button>

    <div
      ref="content"
      class="accordion-content"
      :class="{ 'is-open': isOpen }"
      :inert="!isOpen"
    >
      <div class="accordion-inner">
        <div class="accordion-text">
          <slot />
        </div>
      </div>
    </div>
  </div>
</template>