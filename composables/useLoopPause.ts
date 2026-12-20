import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue';

/**
 * Pauses a section's looping CSS animations when it is off screen or the tab
 * is hidden. The ref belongs to the calling component; no shared state.
 */
export function useLoopPause(target: Ref<HTMLElement | null>) {
  const paused = ref(true);
  let observer: IntersectionObserver | null = null;
  let inView = false;

  function sync() {
    paused.value = !inView || (typeof document !== 'undefined' && document.hidden);
  }

  function onVisibility() {
    sync();
  }

  onMounted(() => {
    const el = target.value;
    if (!el) {
      paused.value = false;
      return;
    }
    if (typeof IntersectionObserver === 'undefined') {
      inView = true;
      sync();
      document.addEventListener('visibilitychange', onVisibility);
      return;
    }
    observer = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        sync();
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    document.addEventListener('visibilitychange', onVisibility);
  });

  onBeforeUnmount(() => {
    observer?.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
  });

  return paused;
}
