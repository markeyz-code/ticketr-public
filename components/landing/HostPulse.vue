<template>
  <section id="host" ref="root" :class="['lp-root scroll-mt-24 bg-sage text-green', paused ? 'lp-paused' : '']" aria-labelledby="host-title">
    <div class="mx-auto grid w-full max-w-[1320px] gap-12 px-4 sm:px-6 py-[84px] min-[860px]:grid-cols-[0.9fr_1.1fr] min-[860px]:items-center min-[860px]:py-[130px]">
      <div>
        <h2 id="host-title" class="lp-reveal max-w-[600px] font-display text-[clamp(44px,5.8vw,80px)] font-semibold leading-[1.02] tracking-[-0.02em]">
          For hosts: the whole room, in one view.
        </h2>
        <p class="mt-6 max-w-[540px] text-[19px] leading-[1.55] text-green/70">
          Live sales, honest inventory, an approval queue for bank transfers and a gate scanner that refuses duplicates. Revenue and attendees reconciled in one place.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <NuxtLink :to="`${adminUrl}/signup`" :class="lpDarkOnLime">Start selling</NuxtLink>
          <NuxtLink :to="adminUrl" :class="lpGhostGreen">Open organizer console</NuxtLink>
        </div>
      </div>

      <!-- Sample dashboard data only. -->
      <div :class="['rounded-[30px] border border-landing-line bg-green p-5 text-cream sm:p-7', soldVisible ? 'lp-sold-visible' : '']">
        <div class="flex items-center justify-between gap-4">
          <h3 class="font-display text-[30px] font-semibold leading-none">Dinner &amp; Awards Night</h3>
          <span class="flex items-center gap-2 text-xs font-semibold text-cream/65">
            <span class="lp-live-dot lp-auto h-2 w-2 rounded-full bg-landing-lime" aria-hidden="true" />
            Selling now
          </span>
        </div>

        <div class="mt-6 grid grid-cols-1 gap-3 min-[860px]:grid-cols-3">
          <div class="rounded-[20px] border border-landing-line p-4">
            <p class="text-xs text-cream/50">Gross</p>
            <p class="mt-2 font-display text-[34px] font-semibold leading-none">₦4.82m</p>
          </div>
          <div class="rounded-[20px] border border-landing-line p-4">
            <p class="text-xs text-cream/50">Sold</p>
            <p class="mt-2 font-display text-[34px] font-semibold leading-none">
              <span class="lp-sold-count" style="--sold-count: 612" aria-label="612 tickets sold"></span>
            </p>
          </div>
          <div class="rounded-[20px] border border-landing-line p-4">
            <p class="text-xs text-cream/50">Checked in</p>
            <p class="mt-2 font-display text-[34px] font-semibold leading-none">78%</p>
          </div>
        </div>

        <div class="mt-6">
          <div role="radiogroup" aria-label="Ticket tier" class="flex flex-wrap gap-2">
            <button
              v-for="tier in tiers"
              :key="tier.name"
              type="button"
              role="radio"
              :aria-checked="activeTier === tier.name"
              class="lp-focus-lime inline-flex min-h-[48px] items-center justify-center rounded-full border px-4 py-2 text-xs font-bold transition-all duration-300 ease-out active:scale-[0.98]"
              :class="activeTier === tier.name ? 'border-landing-lime bg-landing-lime text-green' : 'border-landing-line text-cream/70 hover:border-cream hover:text-cream'"
              @click="activeTier = tier.name"
            >
              {{ tier.name }}
            </button>
          </div>

          <div class="mt-5 flex items-center justify-between gap-4 text-[13px]">
            <span class="font-bold text-cream">{{ selectedTier.name }}</span>
            <span class="text-cream/70">{{ selectedTier.sold }} of {{ selectedTier.total }}</span>
          </div>
          <div class="mt-3 h-2 overflow-hidden rounded-full bg-cream/10">
            <div
              class="h-full rounded-full bg-landing-lime transition-[width] duration-[600ms] ease-out"
              :style="{ width: `${selectedTier.percent}%` }"
              role="progressbar"
              :aria-valuenow="selectedTier.percent"
              aria-valuemin="0"
              aria-valuemax="100"
              :aria-label="`${selectedTier.name} sell-through`"
            />
          </div>
        </div>

        <p class="mt-6 text-[11px] leading-relaxed text-cream/40">Sample numbers. Inventory reconciled, no double scans.</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useLoopPause } from '~/composables/useLoopPause';
import { lpDarkOnLime, lpGhostGreen } from '~/utils/landing';

const root = ref<HTMLElement | null>(null);
const paused = useLoopPause(root);
const adminUrl = computed(() => appOrigin('admin'));

const tiers = [
  { name: 'VVIP', sold: 120, total: 120, percent: 100 },
  { name: 'VIP', sold: 340, total: 400, percent: 85 },
  { name: 'Regular', sold: 152, total: 200, percent: 76 },
  { name: 'Tables', sold: 18, total: 24, percent: 75 },
];
const activeTier = ref('VIP');
const selectedTier = computed(() => tiers.find((tier) => tier.name === activeTier.value) || tiers[1]);

const soldVisible = ref(false);
let observer: IntersectionObserver | null = null;

onMounted(() => {
  if (typeof IntersectionObserver === 'undefined' || !root.value) {
    soldVisible.value = true;
    return;
  }
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        soldVisible.value = true;
        observer?.disconnect();
      }
    },
    { threshold: 0.2 },
  );
  observer.observe(root.value);
});

onBeforeUnmount(() => observer?.disconnect());
</script>
