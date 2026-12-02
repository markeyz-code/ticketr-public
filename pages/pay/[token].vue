<template>
  <div class="min-h-screen bg-paper flex items-center justify-center px-4 py-10">
    <div class="w-full max-w-md">
      <NuxtLink to="/" class="flex items-center justify-center gap-2 mb-6">
        <span class="w-9 h-9 rounded-xl bg-forest text-lime flex items-center justify-center font-display font-bold">t.</span>
        <span class="font-display text-xl font-semibold text-ink">ticketr<span class="text-forest">.</span></span>
      </NuxtLink>

      <div class="surface p-6 sm:p-8 text-center">
        <template v-if="loading">
          <span class="inline-flex w-12 h-12 rounded-full border-2 border-line border-t-forest animate-spin" />
          <h1 class="font-display text-xl font-semibold text-ink mt-5">Preparing secure payment…</h1>
          <p class="text-sm text-muted mt-2">You’ll be redirected to Paystack in a moment.</p>
        </template>

        <template v-else-if="error">
          <span class="w-12 h-12 rounded-2xl bg-coral/10 text-coral flex items-center justify-center mx-auto">
            <AlertTriangle class="w-6 h-6" />
          </span>
          <h1 class="font-display text-xl font-semibold text-ink mt-4">Payment link unavailable</h1>
          <p class="text-sm text-muted mt-2">{{ error }}</p>
          <NuxtLink v-if="eventSlug" :to="`/event/${eventSlug}?tenant=${tenantSlug || ''}`" class="btn-primary btn-sm mt-5">
            Return to event
          </NuxtLink>
          <button v-else class="btn-secondary btn-sm mt-5" type="button" @click="resume">Try again</button>
        </template>

        <template v-else-if="manual">
          <span class="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
            <Building2 class="w-6 h-6" />
          </span>
          <h1 class="font-display text-xl font-semibold text-ink mt-4">Complete your bank transfer</h1>
          <p class="text-sm text-muted mt-2">
            Transfer <strong class="text-ink">{{ formatMoney(manual.totalAmount) }}</strong> using the account below.
            Your order is <span class="mono">{{ manual.orderNumber }}</span>.
          </p>
          <div class="mt-5 rounded-xl border border-line bg-paper p-4 text-left text-[12.5px] space-y-1.5">
            <div class="flex justify-between gap-3"><span class="text-muted">Bank</span><span class="font-semibold text-ink">{{ manual.remittanceAccount?.bankName || 'Contact organizer' }}</span></div>
            <div class="flex justify-between gap-3"><span class="text-muted">Account name</span><span class="font-semibold text-ink">{{ manual.remittanceAccount?.accountName || '—' }}</span></div>
            <div class="flex justify-between gap-3"><span class="text-muted">Account number</span><span class="mono font-semibold text-ink">{{ manual.remittanceAccount?.accountNumber || '—' }}</span></div>
          </div>
          <NuxtLink :to="`/event/${manual.eventSlug}?tenant=${manual.tenantSlug}`" class="btn-primary btn-sm mt-5">
            Return to event to upload receipt
          </NuxtLink>
        </template>
      </div>

      <p class="text-center text-[10.5px] text-muted mt-5">
        Secured by Paystack · Ticketr never stores your card details.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { AlertTriangle, Building2 } from 'lucide-vue-next';

definePageMeta({ layout: false });
useSeoMeta({ title: 'Complete payment', robots: 'noindex, nofollow' });

const route = useRoute();
const loading = ref(true);
const error = ref('');
const eventSlug = ref('');
const tenantSlug = ref('');
const manual = ref<any>(null);

async function resume() {
  loading.value = true;
  error.value = '';
  manual.value = null;
  try {
    const data = await apiRequest<any>('/orders/resume-payment', {
      method: 'POST',
      auth: false,
      body: { token: String(route.params.token || '') },
    });
    if (data.authorizationUrl) {
      window.location.replace(data.authorizationUrl);
      return;
    }
    if (data.paymentMethod === 'MANUAL_TRANSFER') {
      manual.value = data;
      return;
    }
    throw new Error('Payment could not be initialized. Please try again.');
  } catch (err: any) {
    error.value = err?.message || 'This payment link is invalid or has expired.';
    eventSlug.value = err?.details?.eventSlug || '';
    tenantSlug.value = err?.details?.tenantSlug || '';
  } finally {
    loading.value = false;
  }
}

onMounted(resume);
</script>
