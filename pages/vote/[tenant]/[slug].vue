<template>
  <div class="bg-paper min-h-screen">
    <div v-if="loading" class="shell py-24 text-center">
      <span class="inline-flex w-10 h-10 rounded-full border-2 border-line border-t-forest animate-spin" />
      <p class="text-sm text-muted mt-4">Loading voting page…</p>
    </div>

    <div v-else-if="error" class="shell py-24 max-w-lg text-center">
      <span class="w-14 h-14 rounded-2xl bg-coral/10 text-coral flex items-center justify-center mx-auto">
        <Vote class="w-7 h-7" />
      </span>
      <h1 class="font-display text-3xl font-semibold text-ink mt-5">Voting page unavailable</h1>
      <p class="text-sm text-muted mt-2">{{ error }}</p>
      <NuxtLink to="/" class="btn-primary mt-6">Discover events</NuxtLink>
    </div>

    <template v-else-if="data">
      <!-- Hero -->
      <section class="relative overflow-hidden bg-ink text-paper">
        <div class="absolute inset-0">
          <img v-if="data.campaign.coverImageUrl" :src="data.campaign.coverImageUrl" alt="" class="w-full h-full object-cover opacity-30" />
          <div class="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/50" />
          <div class="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/30" />
          <div class="absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-lime/10 blur-[120px]" />
        </div>
        <div class="shell relative py-12 sm:py-16 lg:py-20">
          <div class="flex flex-wrap items-center gap-2 mb-5">
            <span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-paper/80 backdrop-blur">
              <span class="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
              {{ statusLabel }}
            </span>
            <span class="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-paper/60">
              {{ data.tenant?.name || 'Ticketr' }}
            </span>
          </div>
          <h1 class="font-display text-[2.7rem] leading-[0.98] sm:text-6xl lg:text-[4.5rem] font-semibold tracking-[-0.045em] max-w-4xl">
            {{ data.campaign.title }}
          </h1>
          <p v-if="data.campaign.description" class="mt-5 text-[15px] sm:text-base text-paper/65 max-w-2xl leading-relaxed">
            {{ data.campaign.description }}
          </p>
          <div class="flex flex-wrap items-center gap-x-6 gap-y-3 mt-7 text-[12px] font-semibold text-paper/60">
            <span class="flex items-center gap-2"><CalendarDays class="w-4 h-4 text-lime" /> {{ formatDate(data.event?.startDate, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) }}</span>
            <span class="flex items-center gap-2"><MapPin class="w-4 h-4 text-lime" /> {{ data.event?.location }}</span>
            <span class="flex items-center gap-2"><Vote class="w-4 h-4 text-lime" /> {{ data.totalVotes ?? '—' }} votes cast</span>
            <span v-if="data.votingOpen" class="flex items-center gap-2"><Clock3 class="w-4 h-4 text-lime" /> {{ countdown }}</span>
          </div>
          <div class="mt-7 flex flex-wrap gap-2.5">
            <button v-if="data.votingOpen" class="btn-accent !rounded-full px-6" type="button" @click="scrollToContestants">
              Vote now <ArrowDown class="w-4 h-4" />
            </button>
            <button class="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-5 py-3 text-[13px] font-semibold text-paper/80 hover:bg-white/10 transition" type="button" @click="share">
              <Share2 class="w-4 h-4 mr-2" /> Share
            </button>
          </div>
        </div>
      </section>

      <!-- Categories and contestants -->
      <section ref="contestantsEl" class="shell py-10 sm:py-14 scroll-mt-24">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
          <div>
            <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-forest">The ballot</p>
            <h2 class="font-display text-3xl sm:text-4xl font-semibold text-ink mt-1">Choose your winner</h2>
            <p class="text-sm text-muted mt-2">One verified vote per email, per category. Results update live.</p>
          </div>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="category in data.categories"
              :key="category.id"
              type="button"
              class="chip transition"
              :class="activeCategory === category.id ? '!bg-ink !text-paper !border-ink' : 'hover:!border-ink/30'"
              @click="activeCategory = category.id"
            >
              {{ category.title }}
              <span class="ml-1 text-[10px] opacity-60">{{ category.contestants.length }}</span>
            </button>
          </div>
        </div>

        <div v-if="!currentCategory || currentCategory.contestants.length === 0" class="surface p-10 text-center">
          <Vote class="w-8 h-8 text-muted mx-auto" />
          <p class="font-display text-xl font-semibold text-ink mt-3">Candidates are being added</p>
          <p class="text-sm text-muted mt-1">Check back shortly.</p>
        </div>

        <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <article v-for="(contestant, index) in currentCategory.contestants" :key="contestant.id" class="surface overflow-hidden group">
            <div class="relative aspect-[4/4.4] overflow-hidden bg-ink/5">
              <img v-if="contestant.imageUrl" :src="contestant.imageUrl" :alt="contestant.name" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              <div v-else class="w-full h-full bg-grid bg-paper flex items-center justify-center"><UserRound class="w-10 h-10 text-ink/20" /></div>
              <div class="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
              <div class="absolute top-3 left-3 flex gap-1.5">
                <span class="rounded-full bg-ink/70 backdrop-blur px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-paper">#{{ index + 1 }}</span>
                <span v-if="index === 0 && data.resultsVisible && contestant.voteCount > 0" class="rounded-full bg-lime px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-ink">Leading</span>
              </div>
              <div class="absolute bottom-0 inset-x-0 p-4">
                <p class="font-display text-2xl font-semibold text-paper leading-tight">{{ contestant.name }}</p>
                <p class="text-[11px] font-semibold text-paper/70 mt-0.5">{{ currentCategory.title }}<span v-if="contestant.department || contestant.level"> · {{ [contestant.department, contestant.level].filter(Boolean).join(' · ') }}</span></p>
                <p v-if="contestant.tagline" class="text-[11px] text-paper/75 mt-0.5">{{ contestant.tagline }}</p>
              </div>
            </div>
            <div class="p-4">
              <p class="text-[12.5px] text-muted leading-relaxed line-clamp-3 min-h-[54px]">{{ contestant.bio || 'Meet this candidate.' }}</p>
              <p v-if="contestant.socialHandle" class="text-[10px] text-forest mt-2 truncate">{{ contestant.socialHandle }}</p>
              <div class="mt-4 flex items-center justify-between gap-3">
                <div>
                  <p class="text-[9px] font-bold uppercase tracking-[0.12em] text-muted">Votes</p>
                  <p class="font-display text-xl font-semibold text-ink">{{ data.resultsVisible ? (contestant.voteCount || 0) : 'Hidden' }}</p>
                </div>
                <button
                  class="btn-primary btn-sm"
                  type="button"
                  :disabled="!data.votingOpen || hasVoted(currentCategory.id)"
                  @click="openVote(contestant)"
                >
                  <Check v-if="hasVoted(currentCategory.id)" class="w-4 h-4" />
                  {{ hasVoted(currentCategory.id) ? 'Voted' : data.votingOpen ? 'Vote' : 'Closed' }}
                </button>
              </div>
            </div>
          </article>
        </div>

        <div class="mt-8 flex items-start gap-3 rounded-2xl border border-line bg-white p-4 max-w-2xl">
          <ShieldCheck class="w-5 h-5 text-forest shrink-0 mt-0.5" />
          <p class="text-[12px] text-muted leading-relaxed">
            Every vote is verified by email. One vote per email, per category. Organizers can restrict voting to an approved list and can hide results until the reveal.
          </p>
        </div>
      </section>
    </template>

    <!-- Vote modal -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0" enter-to-class="opacity-100"
        leave-active-class="transition duration-150 ease-in" leave-from-class="opacity-100" leave-to-class="opacity-0"
      >
        <div v-if="modalOpen" class="fixed inset-0 z-[100] bg-ink/60 backdrop-blur-[3px] flex items-end sm:items-center justify-center p-0 sm:p-4" @click.self="closeModal">
          <div class="w-full sm:max-w-md bg-paper rounded-t-[24px] sm:rounded-[24px] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
            <div class="flex items-center justify-between px-5 py-4 border-b border-line shrink-0">
              <div>
                <p class="text-[9px] font-bold uppercase tracking-[0.18em] text-forest">Official ballot</p>
                <p class="font-display text-lg font-semibold text-ink">Vote for {{ selected?.name }}</p>
              </div>
              <button type="button" class="p-2 rounded-full hover:bg-white" aria-label="Close" @click="closeModal"><X class="w-4 h-4" /></button>
            </div>

            <div class="p-5 overflow-y-auto">
              <div v-if="selected?.imageUrl" class="flex items-center gap-3 rounded-xl border border-line bg-white p-3 mb-5">
                <img :src="selected.imageUrl" alt="" class="w-12 h-12 rounded-lg object-cover" />
                <div class="min-w-0">
                  <p class="font-semibold text-ink text-sm truncate">{{ selected.name }}</p>
                  <p class="text-[11px] text-muted truncate">{{ currentCategory?.title }}</p>
                </div>
              </div>

              <template v-if="stage === 'email'">
                <label class="label">Your email address</label>
                <input v-model.trim="email" type="email" class="input !py-3" placeholder="you@example.com" autocomplete="email" @keyup.enter="requestCode" />
                <p class="text-[11px] text-muted mt-2">We send a 6-digit code. One vote per email, per category.</p>
                <p v-if="modalError" class="field-error mt-2">{{ modalError }}</p>
                <button class="btn-primary w-full mt-5" type="button" :disabled="sending" @click="requestCode">
                  {{ sending ? 'Sending code…' : 'Send voting code' }}
                </button>
              </template>

              <template v-else>
                <label class="label">Enter the 6-digit code</label>
                <input v-model="code" type="text" inputmode="numeric" maxlength="6" class="input !py-3 mono !text-center !text-2xl !tracking-[0.35em]" placeholder="000000" @keyup.enter="verifyAndVote" />
                <p class="text-[11px] text-muted mt-2">Sent to <strong class="text-ink">{{ email }}</strong>. <button class="text-forest font-semibold underline" type="button" @click="stage = 'email'">Change</button></p>
                <p v-if="modalError" class="field-error mt-2">{{ modalError }}</p>
                <button class="btn-primary w-full mt-5" type="button" :disabled="verifying" @click="verifyAndVote">
                  {{ verifying ? 'Counting vote…' : 'Verify and vote' }}
                </button>
                <button class="btn-ghost btn-sm w-full mt-2" type="button" :disabled="sending" @click="requestCode">Resend code</button>
              </template>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import {
  ArrowDown,
  CalendarDays,
  Check,
  Clock3,
  MapPin,
  Share2,
  ShieldCheck,
  UserRound,
  Vote,
  X,
} from 'lucide-vue-next';
import { toast } from 'vue-sonner';

const route = useRoute();
const tenantSlug = String(route.params.tenant || '');
const campaignSlug = String(route.params.slug || '');

const loading = ref(true);
const error = ref('');
const data = ref<any>(null);
const activeCategory = ref('');
const contestantsEl = ref<HTMLElement | null>(null);

const modalOpen = ref(false);
const selected = ref<any>(null);
const email = ref('');
const code = ref('');
const stage = ref<'email' | 'code'>('email');
const sending = ref(false);
const verifying = ref(false);
const modalError = ref('');
const votedCategories = ref<Set<string>>(new Set());
const now = ref(Date.now());
let clock: ReturnType<typeof setInterval> | undefined;

const currentCategory = computed(() => data.value?.categories?.find((c: any) => c.id === activeCategory.value));
const statusLabel = computed(() => {
  if (!data.value) return '';
  if (data.value.votingOpen) return 'Voting is live';
  if (data.value.campaign.status === 'FINALISED') return 'Final results';
  return 'Voting closed';
});
const countdown = computed(() => {
  const closes = data.value?.campaign?.closesAt ? new Date(data.value.campaign.closesAt).getTime() : 0;
  if (!closes || closes <= now.value) return 'Closing soon';
  const diff = closes - now.value;
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  return days > 0 ? `${days}d ${hours}h left` : `${hours}h ${minutes}m left`;
});

function tokenKey() {
  return `ticketr_vote_token_${data.value?.campaign?.id}`;
}

function hasVoted(categoryId: string) {
  return votedCategories.value.has(categoryId);
}

async function load() {
  loading.value = true;
  error.value = '';
  try {
    const payload = await apiRequest<any>(`/voting/public/${encodeURIComponent(tenantSlug)}/${encodeURIComponent(campaignSlug)}`, { auth: false });
    data.value = payload;
    activeCategory.value = payload.categories?.[0]?.id || '';
    useSeoMeta({
      title: `${payload.campaign.title} — Vote | Ticketr`,
      description: payload.campaign.description || `Vote in ${payload.campaign.title}.`,
    });
    const stored = sessionStorage.getItem(tokenKey());
    if (stored) {
      // Token presence only unlocks the direct-vote path; the server remains authoritative.
      votedCategories.value = new Set(JSON.parse(sessionStorage.getItem(`${tokenKey()}_categories`) || '[]'));
    }
  } catch (err: any) {
    error.value = err?.message || 'This voting page could not be loaded.';
  } finally {
    loading.value = false;
  }
}

function openVote(contestant: any) {
  selected.value = contestant;
  modalError.value = '';
  code.value = '';
  stage.value = 'email';
  const savedEmail = sessionStorage.getItem('ticketr_voter_email');
  if (savedEmail) email.value = savedEmail;
  modalOpen.value = true;
}

function closeModal() {
  if (verifying.value) return;
  modalOpen.value = false;
  modalError.value = '';
}

async function requestCode() {
  modalError.value = '';
  if (!email.value || !email.value.includes('@')) {
    modalError.value = 'Enter a valid email address';
    return;
  }
  sending.value = true;
  try {
    await apiRequest(`/voting/public/${encodeURIComponent(tenantSlug)}/${encodeURIComponent(campaignSlug)}/request-code`, {
      method: 'POST',
      auth: false,
      body: { email: email.value },
    });
    sessionStorage.setItem('ticketr_voter_email', email.value);
    stage.value = 'code';
    toast.success('Code sent. Check your email.');
  } catch (err: any) {
    modalError.value = err?.message || 'Could not send the code.';
  } finally {
    sending.value = false;
  }
}

async function verifyAndVote() {
  modalError.value = '';
  if (!/^\d{6}$/.test(code.value)) {
    modalError.value = 'Enter the 6-digit code from your email';
    return;
  }
  verifying.value = true;
  try {
    const verified = await apiRequest<any>(
      `/voting/public/${encodeURIComponent(tenantSlug)}/${encodeURIComponent(campaignSlug)}/verify`,
      { method: 'POST', auth: false, body: { email: email.value, code: code.value } },
    );
    await castVote(verified.voteToken);
  } catch (err: any) {
    modalError.value = err?.message || 'The vote could not be counted.';
  } finally {
    verifying.value = false;
  }
}

async function castVote(voteToken: string) {
  if (!selected.value || !currentCategory.value) return;
  const result = await apiRequest<any>(
    `/voting/public/${encodeURIComponent(tenantSlug)}/${encodeURIComponent(campaignSlug)}/vote`,
    {
      method: 'POST',
      auth: false,
      body: {
        voteToken,
        categoryId: currentCategory.value.id,
        contestantId: selected.value.id,
      },
    },
  );
  const contestant = currentCategory.value.contestants.find((item: any) => item.id === selected.value.id);
  if (contestant) contestant.voteCount = result.voteCount;
  if (data.value) data.value.totalVotes = result.totalVotes;
  votedCategories.value = new Set([...votedCategories.value, currentCategory.value.id]);
  sessionStorage.setItem(`${tokenKey()}_categories`, JSON.stringify([...votedCategories.value]));
  modalOpen.value = false;
  toast.success('Your vote has been counted.');
}

function scrollToContestants() {
  contestantsEl.value?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

async function share() {
  const url = window.location.href;
  try {
    if (navigator.share) {
      await navigator.share({ title: data.value?.campaign?.title, url });
      return;
    }
    await navigator.clipboard.writeText(url);
    toast.success('Voting link copied.');
  } catch {
    /* share cancelled */
  }
}

onMounted(() => {
  load();
  clock = setInterval(() => (now.value = Date.now()), 30_000);
});
onUnmounted(() => {
  if (clock) clearInterval(clock);
});

useSeoMeta({ robots: 'index, follow' });
</script>
