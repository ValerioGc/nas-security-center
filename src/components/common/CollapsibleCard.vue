<script setup lang="ts">

interface Props {
  title: string;
  description?: string;
  status?: string;
  tone?: 'on' | 'off' | 'warning';
  open?: boolean;
  testid?: string;
}

const props = withDefaults(defineProps<Props>(), {
  description: '',
  status: '',
  tone: 'off',
  open: false,
  testid: undefined,
});

</script>

<template>
  <details class="collapsible_card" :open="props.open" :data-testid="props.testid">
    <summary class="collapsible_card_summary">
      <span class="collapsible_card_heading">
        <h3>{{ props.title }}</h3>
        <span v-if="props.description" class="muted">{{ props.description }}</span>
      </span>
      <span
        v-if="props.status"
        class="collapsible_card_status"
        :class="`collapsible_card_status--${props.tone}`"
      >
        {{ props.status }}
      </span>
      <span class="collapsible_card_chevron" aria-hidden="true"></span>
    </summary>

    <div class="collapsible_card_body">
      <slot></slot>
    </div>
  </details>
</template>

<style scoped lang="scss">

.collapsible_card {
  border: 1px solid var(--nas-outline);
  border-radius: 12px;
  background: var(--nas-panel);
  transition: border-color 0.15s ease;

  &[open] {
    border-color: var(--nas-border);

    .collapsible_card_chevron {
      transform: rotate(-135deg);
    }
  }
}

.collapsible_card_summary {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 12px;
  cursor: pointer;
  list-style: none;

  &::-webkit-details-marker {
    display: none;
  }

  &:hover {
    background: var(--nas-hover);
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
}

.collapsible_card_heading {
  display: grid;
  flex: 1;
  gap: 4px;
  min-width: 0;

  h3 {
    margin: 0;
    font-size: 15px;
  }

  .muted {
    font-size: 13px;
    line-height: 1.45;
  }
}

.collapsible_card_status {
  flex: none;
  padding: 3px 10px;
  border: 1px solid var(--nas-border);
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;

  &--on {
    border-color: color-mix(in srgb, var(--accent) 45%, transparent);
    background: color-mix(in srgb, var(--accent) 12%, transparent);
    color: var(--accent);
  }

  &--off {
    color: var(--nas-muted);
  }

  &--warning {
    border-color: color-mix(in srgb, var(--tone-warning) 50%, transparent);
    background: color-mix(in srgb, var(--tone-warning) 14%, transparent);
    color: var(--tone-warning);
  }
}

.collapsible_card_chevron {
  flex: none;
  width: 8px;
  height: 8px;
  margin: 0 4px;
  border-right: 2px solid var(--nas-muted);
  border-bottom: 2px solid var(--nas-muted);
  transform: rotate(45deg);
  transition: transform 0.15s ease;
}

.collapsible_card_body {
  display: grid;
  gap: 14px;
  padding: 4px 16px 16px;
}

</style>
