/**
 * Records a visit for public event pages. The API stores per-event views and
 * unique visitor keys; it never blocks rendering and never throws into the UI.
 */
export default defineNuxtPlugin(() => {
  const route = useRoute();
  const tracked = new Set<string>();

  function visitorId(): string {
    const key = 'ticketr_visitor_id';
    let id = localStorage.getItem(key);
    if (!id) {
      id =
        typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      localStorage.setItem(key, id);
    }
    return id;
  }

  function tenantSlug(): string {
    const queryTenant = typeof route.query.tenant === 'string' ? route.query.tenant : '';
    if (queryTenant) return queryTenant;
    const parts = window.location.hostname.split('.');
    if (parts.length > 2) {
      const first = parts[0];
      if (!['www', 'admin', 'superadmin', 'super-admin'].includes(first) && !first.startsWith('admin-')) {
        return first;
      }
    }
    return '';
  }

  async function track() {
    const match = route.path.match(/^\/event\/([^/]+)\/?$/);
    if (!match) return;
    const eventSlug = decodeURIComponent(match[1]);
    const key = `${eventSlug}:${route.path}`;
    if (tracked.has(key)) return;
    tracked.add(key);

    try {
      await $fetch(`${apiBase()}/analytics/track-visit`, {
        method: 'POST',
        keepalive: true,
        body: {
          tenantId: tenantSlug() || undefined,
          eventSlug,
          page: route.fullPath,
          visitorId: visitorId(),
        },
      });
    } catch {
      // Analytics must never affect the buyer experience.
    }
  }

  watch(() => route.fullPath, track, { immediate: true });
});
