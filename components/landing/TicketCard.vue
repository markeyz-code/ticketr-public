<template>
  <div class="relative w-full max-w-[430px] mx-auto">
    <div class="lp-ticket-float lp-auto relative rounded-[28px] bg-cream text-green shadow-[0_30px_70px_-30px_rgba(0,0,0,0.75)]">
      <div class="relative overflow-hidden rounded-t-[28px] px-6 pb-4 pt-6 sm:px-8 sm:pt-8">
        <div class="flex items-start justify-between gap-4">
          <div>
            <p class="font-instrument text-[30px] leading-[0.95]">Dinner &amp;<br />Awards Night</p>
            <p class="mt-2 font-manrope text-[11px] font-semibold tracking-[0.02em] text-green/70">Admit one</p>
          </div>
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-green/25">
            <span class="h-2 w-2 rounded-full bg-green" />
          </div>
        </div>

        <div class="mt-5 grid grid-cols-[1fr_auto] items-end gap-4">
          <div class="relative mx-auto w-full max-w-[215px] overflow-hidden rounded-[8px] bg-cream p-2">
            <QrGraphic seed="dinner-awards-night" label="Example QR code" class="lp-auto h-auto w-full text-green" />
            <span class="lp-scan-loop lp-auto absolute inset-x-0 top-0 h-8 bg-landing-lime/80 blur-[1px]" aria-hidden="true" />
          </div>
          <div class="relative flex h-40 w-28 items-center justify-center">
            <span class="lp-stamp-admitted lp-auto absolute rotate-[-7deg] rounded-md border-2 border-green px-2.5 py-1.5 font-manrope text-[11px] font-extrabold tracking-[0.08em] text-green" aria-hidden="true">ADMITTED</span>
            <span class="lp-stamp-used lp-auto absolute rotate-[-2deg] rounded-md border-2 border-[#B42318] px-2.5 py-1.5 font-manrope text-[10px] font-extrabold tracking-[0.06em] text-[#B42318]" aria-hidden="true">ALREADY USED</span>
          </div>
        </div>
      </div>

      <div class="relative">
        <div class="mx-7 border-t border-dashed border-green/35" />
        <span class="lp-ticket-notch left-[-14px] top-[-14px]" aria-hidden="true" />
        <span class="lp-ticket-notch right-[-14px] top-[-14px]" aria-hidden="true" />
      </div>

      <div class="flex items-center justify-between gap-3 rounded-b-[28px] px-6 py-5 font-manrope text-[11px] font-semibold sm:px-8">
        <span>Single-use QR</span>
        <span>Verified at the gate</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import QrGraphic from './QrGraphic.vue';
</script>
