<script setup lang="ts">

interface Props {
  state: 'active' | 'off' | 'problem' | 'busy';
  label: string;
  testid?: string;
}

withDefaults(defineProps<Props>(), { testid: undefined });

</script>

<template>
  <span class="status_badge" :class="`status_badge_${state}`" :data-testid="testid">
    {{ label }}
  </span>
</template>

<style scoped lang="scss">

.status_badge {
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--status-off-bg);
  color: var(--status-off-color);
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
}

.status_badge_active {
  background: var(--status-bg);
  color: var(--status-color);
}

.status_badge_problem {
  background: color-mix(in srgb, var(--tone-warning) 15%, var(--nas-surface));
  color: var(--tone-warning);
}

</style>
