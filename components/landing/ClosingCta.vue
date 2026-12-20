<template>
  <section class="lp-root bg-green text-cream" aria-labelledby="closing-title">
    <div class="mx-auto w-full max-w-[1320px] px-4 sm:px-6 pb-10 pt-[84px] min-[860px]:pb-14 min-[860px]:pt-[130px]">
      <div class="rounded-[36px] bg-landing-lime p-[26px] text-green min-[860px]:p-[70px]">
        <div class="max-w-[800px]">
          <h2 id="closing-title" class="lp-reveal font-display text-[clamp(44px,5.8vw,80px)] font-semibold leading-[1.02] tracking-[-0.02em]">
            Bring your next event to a platform that respects the ticket.
          </h2>
          <p class="mt-6 max-w-[540px] text-[19px] leading-[1.5] text-green/70">
            Transparent fees. Live reconciliation. No spreadsheet archaeology after the gate closes.
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            <NuxtLink :to="`${adminUrl}/signup`" :class="lpDarkOnLime">Create your event</NuxtLink>
            <NuxtLink to="/my-tickets" :class="lpGhostGreen">Find my tickets</NuxtLink>
          </div>
        </div>
      </div>

      <footer class="mt-12 border-t border-landing-line pt-7">
        <div class="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <NuxtLink to="/" class="inline-flex items-center gap-2.5 text-cream" aria-label="Ticketr home">
              <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-landing-lime">
                <Ticket class="h-[18px] w-[18px] text-green" />
              </span>
              <span class="font-display text-[27px] font-semibold leading-none">ticketr<span class="text-landing-lime">.</span></span>
            </NuxtLink>
            <p class="mt-3 max-w-[330px] text-[12px] leading-relaxed text-cream/55">Every pass single-use. Every price transparent. Every ticket private.</p>
          </div>

          <div class="flex flex-wrap gap-x-8 gap-y-3 text-[12px] text-cream/60">
            <NuxtLink to="/events" class="lp-focus-lime inline-flex min-h-[44px] items-center transition-all duration-300 hover:text-cream active:scale-[0.98]">Discover events</NuxtLink>
            <NuxtLink to="/my-tickets" class="lp-focus-lime inline-flex min-h-[44px] items-center transition-all duration-300 hover:text-cream active:scale-[0.98]">My tickets</NuxtLink>
            <NuxtLink :to="adminUrl" class="lp-focus-lime inline-flex min-h-[44px] items-center transition-all duration-300 hover:text-cream active:scale-[0.98]">Organizer console</NuxtLink>
            <NuxtLink :to="`${adminUrl}/signup`" class="lp-focus-lime inline-flex min-h-[44px] items-center transition-all duration-300 hover:text-cream active:scale-[0.98]">Create an event</NuxtLink>
            <NuxtLink to="/legal/privacy" class="lp-focus-lime inline-flex min-h-[44px] items-center transition-all duration-300 hover:text-cream active:scale-[0.98]">Privacy</NuxtLink>
            <NuxtLink to="/legal/terms" class="lp-focus-lime inline-flex min-h-[44px] items-center transition-all duration-300 hover:text-cream active:scale-[0.98]">Terms</NuxtLink>
            <NuxtLink to="/legal/refunds" class="lp-focus-lime inline-flex min-h-[44px] items-center transition-all duration-300 hover:text-cream active:scale-[0.98]">Refunds</NuxtLink>
          </div>
        </div>

        <div class="mt-8 flex flex-col gap-2 text-[11px] text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Ticketr. Built for trustworthy live events.</p>
          <a href="mailto:support@ticketr.org" class="lp-focus-lime inline-flex min-h-[44px] items-center transition-all duration-300 hover:text-cream active:scale-[0.98]">support@ticketr.org</a>
        </div>
      </footer>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Ticket } from 'lucide-vue-next';
import { lpDarkOnLime, lpGhostGreen } from '~/utils/landing';

const adminUrl = computed(() => appOrigin('admin'));
</script>
