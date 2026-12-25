<script setup lang="ts">

export interface Detail {
  label: string;
  value: string;
  problem?: boolean;
  testid?: string;
}

interface Props {
  label: string;
  details: Detail[];
  testid?: string;
}

withDefaults(defineProps<Props>(), { testid: undefined });

</script>

<template>
  <dl class="detail_grid" :aria-label="label" :data-testid="testid">
    <div
      v-for="detail in details"
      :key="detail.label"
      class="detail"
      :class="{ detail_problem: detail.problem }"
    >
      <dt>{{ detail.label }}</dt>
      <dd :data-testid="detail.testid">{{ detail.value }}</dd>
    </div>
  </dl>
</template>

<style scoped lang="scss">

.detail_grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr));
  gap: 10px;
  margin: 0;
}

.detail {
  display: grid;
  gap: 4px;
  min-width: 0;
  padding: 12px 14px;
  border: 1px solid var(--nas-border);
  border-radius: 9px;
  background: var(--nas-sunken);

  dt {
    color: var(--nas-muted);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  dd {
    margin: 0;
    font-weight: 600;
    overflow-wrap: anywhere;
  }
}

.detail_problem {
  border-color: color-mix(in srgb, var(--tone-warning) 55%, var(--nas-border));

  dd {
    color: var(--tone-warning);
  }
}

</style>
