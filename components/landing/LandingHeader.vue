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
          ref="menuButton"
          :aria-expanded="menuOpen"
          aria-controls="landing-mobile-menu"
          @click="menuOpen = !menuOpen"
        >
          {{ menuOpen ? 'Close' : 'Menu' }}
        </button>
      </div>
    </div>

    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="menuOpen"
          id="landing-mobile-menu"
          class="fixed inset-0 z-[100] flex h-[100dvh] flex-col bg-green text-cream lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div class="flex h-[76px] shrink-0 items-center justify-between border-b border-landing-line px-4 sm:px-6">
            <NuxtLink to="/" class="lp-focus-lime inline-flex items-center gap-2 rounded-full py-2" aria-label="Ticketr home" @click="menuOpen = false">
              <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-landing-lime">
                <Ticket class="h-[18px] w-[18px] text-green" />
              </span>
              <span class="font-display text-[31px] font-semibold leading-none">ticketr<span class="text-landing-lime">.</span></span>
            </NuxtLink>
            <button
              ref="menuCloseButton"
              type="button"
              class="lp-focus-lime inline-flex min-h-[48px] items-center justify-center rounded-full border border-landing-line px-4 py-2 text-[12px] font-semibold text-cream transition-all duration-300 hover:bg-cream hover:text-green active:scale-[0.98]"
              @click="closeMenu"
            >
              Close
            </button>
          </div>

          <nav class="mx-auto flex w-full max-w-[1320px] flex-1 flex-col overflow-y-auto px-4 pb-8 pt-4 sm:px-6" aria-label="Mobile primary">
            <NuxtLink
              to="/events"
              class="lp-focus-lime flex min-h-[68px] items-center border-b border-landing-line font-display text-[28px] font-semibold text-cream transition-colors duration-300 hover:text-landing-lime active:scale-[0.98]"
              @click="closeMenu"
            >Discover events</NuxtLink>
            <a
              href="#journey"
              class="lp-focus-lime flex min-h-[68px] items-center border-b border-landing-line font-display text-[28px] font-semibold text-cream transition-colors duration-300 hover:text-landing-lime active:scale-[0.98]"
              @click="closeMenu"
            >How it works</a>
            <NuxtLink
              :to="`${adminUrl}/signup`"
              class="lp-focus-lime flex min-h-[68px] items-center border-b border-landing-line font-display text-[28px] font-semibold text-cream transition-colors duration-300 hover:text-landing-lime active:scale-[0.98]"
              @click="closeMenu"
            >For organizers</NuxtLink>

            <div class="mt-auto grid grid-cols-1 gap-2 pt-8 sm:grid-cols-2">
              <NuxtLink to="/my-tickets" class="lp-focus-lime inline-flex min-h-[52px] items-center justify-center rounded-full border border-landing-line px-5 py-3 text-sm font-semibold text-cream transition-all duration-300 hover:bg-cream hover:text-green active:scale-[0.98]" @click="closeMenu">My tickets</NuxtLink>
              <NuxtLink :to="adminUrl" class="lp-focus-lime inline-flex min-h-[52px] items-center justify-center rounded-full bg-landing-lime px-5 py-3 text-sm font-bold text-green transition-all duration-300 hover:bg-cream active:scale-[0.98]" @click="closeMenu">Organizer console</NuxtLink>
            </div>
            <p class="mt-5 text-center text-[11px] text-cream/45">Every pass single-use. Every price transparent. Every ticket private.</p>
          </nav>
        </div>
      </Transition>
    </Teleport>
  </header>
</template>

<script setup lang="ts">
import { Ticket } from 'lucide-vue-next';
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';

const menuOpen = ref(false);
const menuButton = ref<HTMLButtonElement | null>(null);
const menuCloseButton = ref<HTMLButtonElement | null>(null);
let previousOverflow = '';
const adminUrl = computed(() => appOrigin('admin'));

function closeMenu() {
  if (!menuOpen.value) return;
  menuOpen.value = false;
  nextTick(() => menuButton.value?.focus());
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && menuOpen.value) closeMenu();
}

watch(menuOpen, (open) => {
  if (typeof document === 'undefined') return;
  if (open) {
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    nextTick(() => menuCloseButton.value?.focus());
  } else {
    document.body.style.overflow = previousOverflow;
  }
});

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') document.body.style.overflow = previousOverflow;
  window.removeEventListener('keydown', onKeydown);
});

if (typeof window !== 'undefined') window.addEventListener('keydown', onKeydown);
</script>
