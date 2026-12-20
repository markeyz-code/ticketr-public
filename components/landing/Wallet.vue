<template>
  <section id="wallet" ref="root" :class="['lp-root bg-green text-cream', paused ? 'lp-paused' : '']" aria-labelledby="wallet-title">
    <div class="mx-auto grid w-full max-w-[1320px] gap-12 px-4 sm:px-6 py-[84px] min-[860px]:grid-cols-[1.05fr_0.95fr] min-[860px]:items-center min-[860px]:py-[130px]">
      <div>
        <h2 id="wallet-title" class="lp-reveal font-display text-[clamp(44px,5.8vw,80px)] font-semibold leading-[1.02] tracking-[-0.02em]">
          Your tickets, behind a private link.
        </h2>
        <p class="mt-6 max-w-[540px] text-[19px] leading-[1.55] text-cream/70">
          Enter the email you used at checkout. We send a private wallet link. There is no public ticket search, so nobody can pull up your QR codes.
        </p>

        <form class="mt-8 max-w-[540px]" novalidate @submit.prevent="submit">
          <label for="wallet-email" class="mb-2 block text-sm font-semibold text-cream">Email address</label>
          <div class="flex flex-col gap-3 rounded-[28px] border border-landing-line bg-cream p-2 sm:flex-row sm:items-center sm:rounded-full">
            <input
              id="wallet-email"
              v-model.trim="email"
              type="email"
              inputmode="email"
              autocomplete="email"
              placeholder="you@example.com"
              class="lp-focus-green min-h-[48px] min-w-0 flex-1 rounded-full bg-transparent px-4 py-3 text-[15px] text-green placeholder:text-green/40 focus:outline-none"
              :aria-invalid="emailError ? 'true' : undefined"
              aria-describedby="wallet-status"
              @input="emailTouched = true; statusMessage = ''"
            />
            <button
              type="submit"
              :disabled="sending"
              class="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-full border border-landing-lime bg-landing-lime px-5 py-3 text-sm font-bold text-green transition-all duration-300 ease-out hover:border-green hover:bg-green hover:text-cream active:scale-[0.98] disabled:cursor-wait disabled:opacity-60 lp-focus-green"
            >
              {{ sending ? 'Sending…' : 'Email my tickets' }}
            </button>
          </div>

          <div id="wallet-status" aria-live="polite" class="min-h-[30px] pt-3">
            <p v-if="emailError" class="text-sm text-[#FFB4A5]">{{ emailError }}</p>
            <Transition
              enter-active-class="transition duration-300 ease-out"
              enter-from-class="opacity-0 translate-y-1"
              enter-to-class="opacity-100 translate-y-0"
              leave-active-class="transition duration-150 ease-in"
              leave-from-class="opacity-100"
              leave-to-class="opacity-0"
            >
              <p v-if="emailValid" class="text-sm text-landing-lime">Good. We'll send the link to that inbox.</p>
            </Transition>
            <p v-if="statusMessage" class="mt-2 text-sm" :class="statusType === 'error' ? 'text-[#FFB4A5]' : 'text-cream/75'">{{ statusMessage }}</p>
          </div>
        </form>
      </div>

      <div class="flex justify-center min-[860px]:justify-end">
        <div class="w-full max-w-[330px] rounded-[28px] border border-landing-line bg-cream p-5 text-green">
          <div class="relative mx-auto aspect-square w-full max-w-[255px]">
            <span class="absolute inset-0 transition-opacity duration-500 ease-out" :class="activeQr === 0 ? 'opacity-100' : 'opacity-0'" :aria-hidden="activeQr !== 0">
              <QrGraphic seed="wallet-one" label="Example QR code" class="h-full w-full text-green" />
            </span>
            <span class="absolute inset-0 transition-opacity duration-500 ease-out" :class="activeQr === 1 ? 'opacity-100' : 'opacity-0'" :aria-hidden="activeQr !== 1">
              <QrGraphic seed="wallet-two" label="Example QR code" class="h-full w-full text-green" />
            </span>
          </div>
          <Transition
            mode="out-in"
            enter-active-class="transition duration-300 ease-out"
            enter-from-class="opacity-0"
            enter-to-class="opacity-100"
            leave-active-class="transition duration-150 ease-in"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
          >
            <p :key="activeQr" class="mt-4 text-center text-sm font-semibold text-green/70">
              {{ activeQr === 0 ? 'Your QR' : 'Transferred. Old code voided.' }}
            </p>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useLoopPause } from '~/composables/useLoopPause';
import QrGraphic from './QrGraphic.vue';

const root = ref<HTMLElement | null>(null);
const paused = useLoopPause(root);

const email = ref('');
const emailTouched = ref(false);
const sending = ref(false);
const statusMessage = ref('');
const statusType = ref<'success' | 'error'>('success');
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const emailValid = computed(() => emailRegex.test(email.value));
const emailError = computed(() => (emailTouched.value && email.value && !emailValid.value ? 'Enter a valid email address.' : ''));

const activeQr = ref(0);
let qrTimer: ReturnType<typeof setInterval> | null = null;

function submit() {
  emailTouched.value = true;
  if (!emailValid.value) return;
  if (sending.value) return;
  sending.value = true;
  statusMessage.value = '';
  apiRequest<any>('/orders/wallet/request-link', { method: 'POST', auth: false, body: { email: email.value } })
    .then((data) => {
      statusType.value = 'success';
      statusMessage.value = data?.message || 'If that email has tickets, a private link is on its way. Check your inbox and spam folder.';
    })
    .catch((err) => {
      statusType.value = 'error';
      statusMessage.value = errorMessage(err, 'We could not send that link. Please try again.');
    })
    .finally(() => {
      sending.value = false;
    });
}

onMounted(() => {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  qrTimer = setInterval(() => {
    if (typeof document !== 'undefined' && document.hidden) return;
    if (!paused.value) activeQr.value = activeQr.value === 0 ? 1 : 0;
  }, 4000);
});

onBeforeUnmount(() => {
  if (qrTimer) clearInterval(qrTimer);
});
</script>
