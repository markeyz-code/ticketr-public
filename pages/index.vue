<template>
  <div class="lp-root min-h-screen bg-green font-manrope text-cream">
    <a href="#landing-main" class="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-cream focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-green">Skip to content</a>
    <LandingHeader />
    <main id="landing-main">
      <Hero />
      <EventBand />
      <Journey />
      <CheatIt />
      <HostPulse />
      <Wallet />
      <Faq />
      <ClosingCta />
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import LandingHeader from '~/components/landing/LandingHeader.vue';
import Hero from '~/components/landing/Hero.vue';
import EventBand from '~/components/landing/EventBand.vue';
import Journey from '~/components/landing/Journey.vue';
import CheatIt from '~/components/landing/CheatIt.vue';
import HostPulse from '~/components/landing/HostPulse.vue';
import Wallet from '~/components/landing/Wallet.vue';
import Faq from '~/components/landing/Faq.vue';
import ClosingCta from '~/components/landing/ClosingCta.vue';

definePageMeta({ layout: false });

const route = useRoute();
const reqUrl = useRequestURL();

const tenantSlug = computed(() => {
  if (typeof route.query.tenant === 'string' && route.query.tenant) return route.query.tenant;
  const host = reqUrl.hostname;
  if (host && host !== 'localhost' && host !== '127.0.0.1' && !/^\d+\./.test(host)) {
    const parts = host.split('.');
    if (parts.length > 2 && parts[0] !== 'www' && parts[0] !== 'admin' && !parts[0].startsWith('admin-')) {
      return parts[0];
    }
  }
  return null;
});

const apiUrl = computed(() => {
  const params = new URLSearchParams({ page: '1', limit: '12', includePast: 'false' });
  const base = apiBase();
  return tenantSlug.value
    ? `${base}/events/tenant/${tenantSlug.value}?${params.toString()}`
    : `${base}/events/public/all?${params.toString()}`;
});

const { data } = await useFetch<any>(apiUrl, {
  key: `landing-seo-${tenantSlug.value || 'global'}`,
});

const tenant = computed(() => data.value?.tenant || null);
const events = computed<any[]>(() => data.value?.events?.data || []);
const featured = computed(
  () => events.value.find((event: any) => event.bannerUrl || event.carouselImages?.length) || events.value[0] || null,
);

useSeoMeta({
  title: computed(() => (tenant.value ? `${tenant.value.name} tickets | Ticketr` : 'Ticketr — live events, honestly ticketed')),
  description: computed(() =>
    tenant.value
      ? `Official tickets for ${tenant.value.name}. Verified QR entry, transparent pricing and face-value resale.`
      : 'Discover live events with verified single-use tickets, transparent fees and face-value resale.',
  ),
  ogTitle: computed(() => (tenant.value ? `${tenant.value.name} tickets` : 'Ticketr — live events, honestly ticketed')),
  ogDescription: 'Verified QR entry, transparent pricing and face-value resale.',
  ogImage: computed(() => featured.value?.bannerUrl || tenant.value?.logoUrl || undefined),
  twitterCard: 'summary_large_image',
});
</script>
