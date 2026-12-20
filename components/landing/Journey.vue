<template>
  <section id="journey" class="lp-root scroll-mt-24 bg-cream text-green">
    <div class="mx-auto w-full max-w-[1320px] px-4 sm:px-6 py-[84px] min-[860px]:py-[130px]">
      <h2 class="lp-reveal max-w-[780px] font-display text-[clamp(44px,5.8vw,80px)] font-semibold leading-[1.02] tracking-[-0.02em]">
        Your night, in four moments.
      </h2>

      <div role="tablist" aria-label="Your night in four moments" class="mt-9 flex flex-wrap gap-2">
        <button
          v-for="(tab, index) in tabs"
          :key="tab.id"
          :ref="(el) => { if (el) tabButtons[index] = el as HTMLButtonElement }"
          :id="`journey-tab-${tab.id}`"
          type="button"
          role="tab"
          :aria-selected="active === tab.id"
          aria-controls="journey-panel"
          :tabindex="active === tab.id ? 0 : -1"
          class="lp-focus-green inline-flex min-h-[48px] items-center justify-center rounded-full border px-5 py-2 text-sm font-semibold transition-all duration-300 ease-out active:scale-[0.98]"
          :class="active === tab.id ? 'border-green bg-green text-cream' : 'border-green/30 text-green hover:border-green'"
          @click="select(tab.id)"
          @keydown.left.prevent="moveTab(index, -1)"
          @keydown.right.prevent="moveTab(index, 1)"
          @keydown.home.prevent="moveTab(index, -index)"
          @keydown.end.prevent="moveTab(index, tabs.length - 1 - index)"
        >
          {{ tab.tab }}
        </button>
      </div>

      <div
        id="journey-panel"
        role="tabpanel"
        :aria-labelledby="`journey-tab-${current.id}`"
        class="mt-12 grid gap-10 min-[860px]:grid-cols-[0.82fr_1.18fr] min-[860px]:items-center"
      >
        <div>
          <h3 class="font-display text-[clamp(38px,4vw,56px)] font-semibold leading-[1.03] tracking-[-0.02em]">{{ current.title }}</h3>
          <p class="mt-5 max-w-[440px] text-[19px] leading-[1.5] text-green/70">{{ current.lead }}</p>
          <button
            type="button"
            class="lp-focus-green mt-7 inline-flex min-h-[48px] items-center gap-2 rounded-full px-1 text-sm font-bold text-green transition-colors duration-300 hover:text-green/60 active:scale-[0.98]"
            @click="next"
          >
            {{ active === tabs[tabs.length - 1].id ? 'Start over' : 'Next' }}
            <span aria-hidden="true">{{ active === tabs[tabs.length - 1].id ? '↺' : '→' }}</span>
          </button>
        </div>

        <div :key="active" class="rounded-[30px] bg-green p-5 text-cream sm:p-8">
          <div class="overflow-hidden rounded-[22px] border border-landing-line">
            <div
              v-for="(row, index) in current.rows"
              :key="row.label"
              class="lp-journey-row flex items-center justify-between gap-5 border-b border-landing-line px-5 py-4 text-[14px] last:border-b-0"
              :style="{ '--row': index }"
            >
              <span class="text-cream/55">{{ row.label }}</span>
              <span class="text-right text-cream">{{ row.value }}</span>
            </div>
            <div class="lp-journey-row flex items-center justify-between gap-5 bg-landing-lime px-5 py-4 text-[14px] font-bold text-green" :style="{ '--row': current.rows.length }">
              <span>{{ current.footer }}</span>
              <span aria-hidden="true">✓</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick, ref } from 'vue';

type JourneyTab = {
  id: 'seat' | 'pay' | 'walk' | 'pass';
  tab: string;
  title: string;
  lead: string;
  rows: { label: string; value: string }[];
  footer: string;
};

const tabs: JourneyTab[] = [
  {
    id: 'seat',
    tab: 'Pick your seat',
    title: "See what's really left.",
    lead: 'Availability comes from issued tickets and active holds, so a seat you see is a seat you can get.',
    rows: [
      { label: 'Event', value: 'Dinner & Awards Night' },
      { label: 'Tier', value: 'VIP' },
      { label: 'Hold', value: 'Kept for you while you pay' },
    ],
    footer: 'Seat secured',
  },
  {
    id: 'pay',
    tab: 'Pay clearly',
    title: 'No surprises at checkout.',
    lead: 'Pay by card or verified bank transfer. The platform fee is itemised before you pay, never added at the end.',
    rows: [
      { label: 'Ticket', value: 'Face value' },
      { label: 'Platform fee', value: 'Shown upfront' },
      { label: 'Total', value: 'Itemised' },
    ],
    footer: 'Pay once',
  },
  {
    id: 'walk',
    tab: 'Walk in',
    title: 'One QR. One entry.',
    lead: 'Each pass carries a unique, server-signed code. The scanner works offline and syncs when the network returns.',
    rows: [
      { label: 'First scan', value: 'Admitted' },
      { label: 'Second scan', value: 'Refused' },
      { label: 'Network', value: 'Optional' },
    ],
    footer: "You're in",
  },
  {
    id: 'pass',
    tab: 'Pass it on',
    title: "Can't go? Pass it on fairly.",
    lead: 'Resale is capped at face value. The moment you transfer, your old QR stops working.',
    rows: [
      { label: 'Resale price', value: 'Capped at face value' },
      { label: 'Old QR', value: 'Voided' },
      { label: 'New QR', value: 'Issued to buyer' },
    ],
    footer: 'Transfer done',
  },
];

const active = ref<JourneyTab['id']>('seat');
const tabButtons = ref<HTMLButtonElement[]>([]);
const current = computed(() => tabs.find((tab) => tab.id === active.value) || tabs[0]);

function select(id: JourneyTab['id']) {
  active.value = id;
}

function moveTab(index: number, direction: number) {
  const nextIndex = (index + direction + tabs.length) % tabs.length;
  select(tabs[nextIndex].id);
  nextTick(() => tabButtons.value[nextIndex]?.focus());
}

function next() {
  const index = tabs.findIndex((tab) => tab.id === active.value);
  const nextTab = tabs[(index + 1) % tabs.length];
  select(nextTab.id);
  nextTick(() => tabButtons.value[tabs.indexOf(nextTab)]?.focus());
}
</script>
