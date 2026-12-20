<template>
  <svg
    :viewBox="`-1 -1 ${size + 2} ${size + 2}`"
    role="img"
    :aria-label="label"
    class="block"
    shape-rendering="crispEdges"
  >
    <path :d="path" fill="currentColor" />
  </svg>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    seed?: string;
    label?: string;
  }>(),
  { seed: 'ticketr', label: 'Example QR code' },
);

const size = 21;

function hash(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function isFinder(x: number, y: number) {
  const boxes = [
    [0, 0],
    [14, 0],
    [0, 14],
  ];
  return boxes.some(([bx, by]) => {
    const dx = x - bx;
    const dy = y - by;
    if (dx < -1 || dx > 7 || dy < -1 || dy > 7) return false;
    if (dx === -1 || dx === 7 || dy === -1 || dy === 7) return false;
    if (dx === 0 || dx === 6 || dy === 0 || dy === 6) return true;
    return dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
  });
}

const path = computed(() => {
  const seed = hash(props.seed);
  let d = '';
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (x >= 6 && x <= 8 && y < 9) continue;
      if (y >= 6 && y <= 8 && x < 9) continue;
      if (x >= 14 && x <= 20 && y >= 14 && y <= 20) continue;
      let on: boolean;
      if (isFinder(x, y)) {
        const bx = x >= 14 ? 14 : 0;
        const by = y >= 14 ? 14 : 0;
        const dx = x - bx;
        const dy = y - by;
        if (dx < 0 || dx > 6 || dy < 0 || dy > 6) continue;
        on = dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4);
      } else {
        const bit = (seed ^ Math.imul(x + 7, 374761393) ^ Math.imul(y + 13, 668265263)) >>> 0;
        on = ((bit >>> (x % 17)) & 1) === 1;
      }
      if (on) d += `M${x} ${y}h1v1h-1z`;
    }
  }
  return d;
});
</script>
