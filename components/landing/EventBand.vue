<template>
  <section
    ref="root"
    :class="['lp-root lp-auto overflow-hidden bg-landing-lime text-green', paused || hovered || held ? 'lp-paused' : '']"
    aria-label="Event types we support"
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
    @pointerdown="held = true"
    @pointerup="held = false"
    @pointercancel="held = false"
    @pointerleave="held = false"
  >
    <div class="lp-marquee-track lp-auto flex w-max py-6" aria-hidden="true">
      <div v-for="copy in 2" :key="copy" class="flex shrink-0 items-center gap-12 pr-12">
        <span
          v-for="word in words"
          :key="`${copy}-${word}`"
          class="inline-block whitespace-nowrap font-instrument text-[40px] font-normal leading-none transition-[letter-spacing] duration-300 ease-out hover:tracking-[0.04em] max-[860px]:text-[28px]"
        >
          {{ word }}
        </span>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useLoopPause } from '~/composables/useLoopPause';

const root = ref<HTMLElement | null>(null);
const paused = useLoopPause(root);
const hovered = ref(false);
const held = ref(false);
const words = [
  'Dinner & Awards',
  'Concerts',
  "Freshers' Night",
  'Conferences',
  'Faculty Week',
  'Film Nights',
  'Carnivals',
];
</script>
