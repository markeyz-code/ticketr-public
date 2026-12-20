<template>
  <section id="cheat" ref="root" :class="['lp-root bg-green text-cream', paused ? 'lp-paused' : '']" aria-labelledby="cheat-title">
    <div class="mx-auto grid w-full max-w-[1320px] gap-12 px-4 sm:px-6 py-[84px] min-[860px]:grid-cols-[0.95fr_1.05fr] min-[860px]:items-center min-[860px]:py-[130px]">
      <div>
        <h2 id="cheat-title" class="lp-reveal font-display text-[clamp(44px,5.8vw,80px)] font-semibold leading-[1.02] tracking-[-0.02em]">
          Go on, try to cheat it.
        </h2>
        <p class="mt-6 max-w-[520px] text-[19px] leading-[1.55] text-cream/70">
          Ticketing leaks trust in four places. Pick a trick and see what happens.
        </p>

        <div role="radiogroup" aria-label="Try to cheat Ticketr" class="mt-8 flex flex-wrap gap-2">
          <button
            v-for="(chip, index) in chips"
            :key="chip.id"
            :ref="(el) => { if (el) chipButtons[index] = el as HTMLButtonElement }"
            type="button"
            role="radio"
            :aria-checked="active === chip.id"
            :tabindex="active === chip.id ? 0 : -1"
            class="lp-focus-lime inline-flex min-h-[48px] items-center justify-center rounded-full border px-5 py-2 text-sm font-semibold transition-all duration-300 ease-out active:scale-[0.98]"
            :class="active === chip.id ? 'bg-cream text-green border-cream' : 'border-landing-line text-cream/75 hover:border-cream hover:text-cream'"
            @click="choose(chip.id)"
            @keydown.left.prevent="moveChip(index, -1)"
            @keydown.right.prevent="moveChip(index, 1)"
            @keydown.home.prevent="moveChip(index, -index)"
            @keydown.end.prevent="moveChip(index, chips.length - 1 - index)"
          >
            {{ chip.label }}
          </button>
        </div>

        <div :key="resultKey" class="lp-result-pop mt-6 max-w-[490px] rounded-[24px] border border-landing-line bg-green-2 p-5">
          <span class="inline-flex rounded-full bg-landing-lime px-3 py-1 text-xs font-bold text-green">{{ current.result }}</span>
          <p class="mt-4 text-[16px] leading-[1.55] text-cream/85">{{ current.body }}</p>
        </div>
      </div>

      <div :class="paused || logHovered ? 'lp-paused' : ''" @mouseenter="logHovered = true" @mouseleave="logHovered = false">
        <div class="rounded-[30px] border border-landing-line bg-green-2/70 p-5 sm:p-7">
          <div class="flex items-center justify-between gap-3">
            <h3 class="font-display text-[30px] font-semibold leading-none">Gate log</h3>
            <span class="text-xs text-cream/45">Sample data</span>
          </div>
          <div class="mt-5 h-[390px] overflow-hidden rounded-[18px] border border-landing-line">
            <!-- Sample gate data only. Duplicated for the looping scroll. -->
            <div class="lp-gate-track lp-auto">
              <div v-for="copy in 2" :key="copy" class="divide-y divide-landing-line">
                <div v-for="entry in gateEntries" :key="`${copy}-${entry.id}`" class="flex items-center justify-between gap-4 px-4 py-3.5 text-[13px]">
                  <span class="text-cream/65">{{ entry.label }}</span>
                  <span :class="entry.status === 'Refused' ? 'font-bold text-landing-lime' : 'text-cream/75'">{{ entry.status }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick, ref } from 'vue';
import { useLoopPause } from '~/composables/useLoopPause';

const root = ref<HTMLElement | null>(null);
const paused = useLoopPause(root);
const logHovered = ref(false);

const chips = [
  { id: 'screenshot', label: 'Screenshot a QR', result: 'Refused', body: 'Every pass is single-use. The first scan wins and the copy fails at the gate.' },
  { id: 'resale', label: 'Resell above face value', result: 'Blocked', body: 'Resale is capped at face value. Scalping has no room to work.' },
  { id: 'fee', label: 'Hide a fee', result: 'Not possible', body: 'Platform fees are itemised before payment, never added at the gateway.' },
  { id: 'lookup', label: "Look up a stranger's ticket", result: 'Nothing to find', body: 'Tickets sit behind a private wallet link sent only to the buyer. Public email lookups reveal nothing.' },
];

// Sample gate data. These entries are illustrative, not live event data.
const gateEntries = [
  { id: 'a1', label: 'Gate 1 · Screenshot copy', status: 'Refused' },
  { id: 'a2', label: 'Gate 1 · Pass scanned', status: 'Admitted' },
  { id: 'a3', label: 'Gate 1 · Same pass again', status: 'Refused' },
  { id: 'a4', label: 'Gate 2 · Pass scanned', status: 'Admitted' },
  { id: 'a5', label: 'Gate 1 · Old transferred QR', status: 'Refused' },
  { id: 'a6', label: 'Gate 2 · Pass scanned', status: 'Admitted' },
  { id: 'a7', label: 'Gate 2 · Screenshot copy', status: 'Refused' },
  { id: 'a8', label: 'Gate 1 · Pass scanned', status: 'Admitted' },
];

const active = ref(chips[0].id);
const chipButtons = ref<HTMLButtonElement[]>([]);
const resultKey = ref(0);
const current = computed(() => chips.find((chip) => chip.id === active.value) || chips[0]);

function choose(id: string) {
  active.value = id;
  resultKey.value += 1;
}

function moveChip(index: number, direction: number) {
  const nextIndex = (index + direction + chips.length) % chips.length;
  choose(chips[nextIndex].id);
  nextTick(() => chipButtons.value[nextIndex]?.focus());
}
</script>
