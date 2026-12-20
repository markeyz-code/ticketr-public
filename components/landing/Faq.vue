<template>
  <section id="faq" class="lp-root scroll-mt-24 bg-cream text-green" aria-labelledby="faq-title">
    <div class="mx-auto w-full max-w-[1320px] px-4 sm:px-6 py-[84px] min-[860px]:py-[130px]">
      <div class="max-w-[820px]">
        <h2 id="faq-title" class="lp-reveal font-display text-[clamp(44px,5.8vw,80px)] font-semibold leading-[1.02] tracking-[-0.02em]">Questions</h2>

        <div class="mt-10 border-t border-green/25">
          <details
            v-for="(item, index) in items"
            :key="item.q"
            :ref="(el) => { if (el) detailRefs[index] = el as HTMLDetailsElement }"
            name="f"
            class="lp-faq group border-b border-green/25"
            @toggle="onToggle($event, index)"
          >
            <summary class="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[clamp(24px,3vw,32px)] font-medium leading-[1.15] outline-none lp-focus-green">
              <span>{{ item.q }}</span>
              <span class="lp-faq-plus inline-flex h-7 w-7 shrink-0 items-center justify-center text-[26px] leading-none text-green" aria-hidden="true">+</span>
            </summary>
            <div class="lp-faq-answer pb-6 pr-10 text-[15px] leading-[1.6] text-green/70">
              {{ item.a }}
            </div>
          </details>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';

const items = [
  {
    q: 'How do I know my ticket is real?',
    a: 'Every pass carries a unique, server-signed QR code. Check-in is atomic, so a pass can never be admitted twice.',
  },
  {
    q: 'What if someone screenshots my QR?',
    a: 'Nothing happens for them. The first scan wins and every later scan is refused.',
  },
  {
    q: 'Can I resell my ticket?',
    a: 'Yes, at face value or less. When you transfer it, the old QR is voided and the buyer gets a new one.',
  },
  {
    q: 'Are there hidden fees?',
    a: 'No. Platform fees are itemised before payment.',
  },
  {
    q: 'How do bank transfers work?',
    a: 'Hosts get an approval queue with duplicate bank-reference checks, so every transfer is matched to one order.',
  },
  {
    q: 'Does the scanner work without internet?',
    a: 'Yes. It works offline and syncs when the network returns.',
  },
];

const detailRefs = ref<HTMLDetailsElement[]>([]);
let supportsExclusive = false;

function onToggle(event: Event, index: number) {
  const target = event.target as HTMLDetailsElement;
  if (!target.open || supportsExclusive) return;
  detailRefs.value.forEach((detail, i) => {
    if (detail && i !== index) detail.open = false;
  });
}

onMounted(() => {
  supportsExclusive = typeof HTMLDetailsElement !== 'undefined' && 'name' in HTMLDetailsElement.prototype;
  if (detailRefs.value[0]) detailRefs.value[0].open = true;
});
</script>
