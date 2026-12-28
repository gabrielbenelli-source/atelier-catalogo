<template>
  <span class="impact-badge" :title="label">
    ♻️ {{ label }}
  </span>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ label?: string }>(), {
  label: 'Economía Circular · Segunda Vida'
});
</script>

<style scoped>
.impact-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.8rem;
  border: 1px solid currentColor;
  opacity: 0.9;
}
</style>