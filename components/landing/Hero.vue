<template>
  <section ref="root" :class="['lp-root relative overflow-hidden bg-green text-cream', paused ? 'lp-paused' : '']" aria-labelledby="hero-title">
    <div class="mx-auto grid w-full max-w-[1320px] gap-14 px-4 sm:px-6 py-[84px] min-[860px]:grid-cols-[1.05fr_0.95fr] min-[860px]:items-center min-[860px]:py-[130px]">
      <div>
        <div
          class="inline-flex rounded-full border border-landing-line bg-green-2/60 p-1"
          role="radiogroup"
          aria-label="Choose your Ticketr experience"
        >
          <button
            v-for="(option, index) in modes"
            :key="option.id"
            :ref="(el) => { if (el) modeButtons[index] = el as HTMLButtonElement }"
            type="button"
            role="radio"
            :aria-checked="mode === option.id"
            :tabindex="mode === option.id ? 0 : -1"
            class="lp-focus-lime inline-flex min-h-[48px] items-center justify-center rounded-full px-4 py-2 text-[13px] font-bold transition-colors duration-300 ease-out"
            :class="mode === option.id ? 'bg-landing-lime text-green' : 'text-cream/70 hover:text-cream'"
            @click="setMode(option.id)"
            @keydown.left.prevent="moveMode(index, -1)"
            @keydown.right.prevent="moveMode(index, 1)"
            @keydown.home.prevent="moveMode(index, -index)"
            @keydown.end.prevent="moveMode(index, modes.length - 1 - index)"
          >
            {{ option.label }}
          </button>
        </div>

        <Transition
          mode="out-in"
          enter-active-class="transition duration-[400ms] ease-out"
          enter-from-class="opacity-0 translate-y-4"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-150 ease-in"
          leave-from-class="opacity-100"
          leave-to-class="opacity-0"
        >
          <div :key="mode" class="mt-8">
            <h1 id="hero-title" class="font-display text-[clamp(52px,7.4vw,108px)] font-semibold leading-[1.02] tracking-[-0.02em] text-cream">
              <template v-if="mode === 'going'">Walk in like you belong there.</template>
              <template v-else>Sell out the room. Keep the record straight.</template>
            </h1>
            <p class="mt-6 max-w-[540px] text-[19px] leading-[1.55] text-cream/75">
              <template v-if="mode === 'going'">Every pass is single-use. Every price is the price you pay. Your tickets stay in a private wallet.</template>
              <template v-else>Live sales, honest inventory and a gate scanner that refuses duplicates.</template>
            </p>
            <div class="mt-8 flex flex-wrap gap-3">
              <template v-if="mode === 'going'">
                <NuxtLink to="/events" :class="lpPrimary">Find tickets</NuxtLink>
                <a href="#journey" :class="lpGhostCream">See your night</a>
              </template>
              <template v-else>
                <NuxtLink :to="`${adminUrl}/signup`" :class="lpPrimary">Start selling</NuxtLink>
                <a href="#host" :class="lpGhostCream">See the dashboard</a>
              </template>
            </div>
          </div>
        </Transition>
      </div>

      <div class="relative flex justify-center min-[860px]:justify-end">
        <TicketCard />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue';
import { useLoopPause } from '~/composables/useLoopPause';
import { lpGhostCream, lpPrimary } from '~/utils/landing';
import TicketCard from './TicketCard.vue';

const root = ref<HTMLElement | null>(null);
const paused = useLoopPause(root);
const adminUrl = computed(() => appOrigin('admin'));

const modes = [
  { id: 'going' as const, label: "I'm going out" },
  { id: 'hosting' as const, label: "I'm hosting" },
];
const mode = ref<'going' | 'hosting'>('going');
const modeButtons = ref<HTMLButtonElement[]>([]);

function setMode(next: 'going' | 'hosting') {
  mode.value = next;
}

function moveMode(index: number, direction: number) {
  const nextIndex = (index + direction + modes.length) % modes.length;
  setMode(modes[nextIndex].id);
  nextTick(() => modeButtons.value[nextIndex]?.focus());
}
</script>
