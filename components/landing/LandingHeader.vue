<template>
  <header class="sticky top-0 z-50 border-b border-landing-line bg-green/95 text-cream backdrop-blur-md">
    <div class="mx-auto flex h-[76px] w-full max-w-[1320px] items-center justify-between gap-5 px-4 sm:px-6">
      <NuxtLink to="/" class="lp-focus-lime inline-flex items-center gap-2 rounded-full py-2" aria-label="Ticketr home">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-landing-lime">
          <Ticket class="h-[18px] w-[18px] text-green" />
        </span>
        <span class="font-display text-[31px] font-semibold leading-none">ticketr<span class="text-landing-lime">.</span></span>
      </NuxtLink>

      <nav class="hidden items-center gap-1 lg:flex" aria-label="Primary">
        <NuxtLink to="/events" class="lp-focus-lime inline-flex min-h-[48px] items-center rounded-full px-4 py-2 text-[13px] font-semibold text-cream/70 transition-all duration-300 hover:text-cream active:scale-[0.98]">Discover events</NuxtLink>
        <a href="#journey" class="lp-focus-lime inline-flex min-h-[48px] items-center rounded-full px-4 py-2 text-[13px] font-semibold text-cream/70 transition-all duration-300 hover:text-cream active:scale-[0.98]">How it works</a>
        <NuxtLink :to="`${adminUrl}/signup`" class="lp-focus-lime inline-flex min-h-[48px] items-center rounded-full px-4 py-2 text-[13px] font-semibold text-cream/70 transition-all duration-300 hover:text-cream active:scale-[0.98]">For organizers</NuxtLink>
      </nav>

      <div class="flex items-center gap-2">
        <NuxtLink to="/my-tickets" class="lp-focus-lime hidden min-h-[48px] items-center justify-center rounded-full border border-landing-line px-4 py-2 text-[12px] font-semibold text-cream transition-all duration-300 hover:bg-cream hover:text-green active:scale-[0.98] sm:inline-flex">My tickets</NuxtLink>
        <NuxtLink :to="adminUrl" class="lp-focus-lime hidden min-h-[48px] items-center justify-center rounded-full bg-cream px-4 py-2 text-[12px] font-bold text-green transition-all duration-300 hover:bg-landing-lime active:scale-[0.98] md:inline-flex">Organizer console</NuxtLink>
        <button
          type="button"
          class="lp-focus-lime inline-flex min-h-[48px] items-center justify-center rounded-full border border-landing-line px-4 py-2 text-[12px] font-semibold text-cream lg:hidden"
          :aria-expanded="menuOpen"
          aria-controls="landing-mobile-menu"
          @click="menuOpen = !menuOpen"
        >
          {{ menuOpen ? 'Close' : 'Menu' }}
        </button>
      </div>
    </div>

    <div v-if="menuOpen" id="landing-mobile-menu" class="border-t border-landing-line bg-green px-4 sm:px-6 pb-6 pt-4 lg:hidden">
      <nav class="grid gap-1" aria-label="Mobile primary">
        <NuxtLink to="/events" class="lp-focus-lime flex min-h-[48px] items-center rounded-xl px-3 text-sm font-semibold text-cream/80 transition-all duration-300 hover:bg-green-2 hover:text-cream active:scale-[0.98]" @click="menuOpen = false">Discover events</NuxtLink>
        <a href="#journey" class="lp-focus-lime flex min-h-[48px] items-center rounded-xl px-3 text-sm font-semibold text-cream/80 transition-all duration-300 hover:bg-green-2 hover:text-cream active:scale-[0.98]" @click="menuOpen = false">How it works</a>
        <NuxtLink :to="`${adminUrl}/signup`" class="lp-focus-lime flex min-h-[48px] items-center rounded-xl px-3 text-sm font-semibold text-cream/80 transition-all duration-300 hover:bg-green-2 hover:text-cream active:scale-[0.98]" @click="menuOpen = false">For organizers</NuxtLink>
        <NuxtLink to="/my-tickets" class="lp-focus-lime flex min-h-[48px] items-center rounded-xl px-3 text-sm font-semibold text-cream/80 transition-all duration-300 hover:bg-green-2 hover:text-cream active:scale-[0.98]" @click="menuOpen = false">My tickets</NuxtLink>
        <NuxtLink :to="adminUrl" class="lp-focus-lime flex min-h-[48px] items-center rounded-xl px-3 text-sm font-semibold text-cream/80 transition-all duration-300 hover:bg-green-2 hover:text-cream active:scale-[0.98]" @click="menuOpen = false">Organizer console</NuxtLink>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import { Ticket } from 'lucide-vue-next';
import { computed, ref } from 'vue';

const menuOpen = ref(false);
const adminUrl = computed(() => appOrigin('admin'));
</script>
