<script setup lang="ts">

interface Props {
  title: string;
  note?: string;
  /** Heading of a whole panel rather than of one of its parts */
  main?: boolean;
}

withDefaults(defineProps<Props>(), { note: '', main: false });

</script>

<template>
  <div class="panel_row">
    <div class="panel_row_text">
      <component :is="main ? 'h2' : 'h3'">{{ title }}</component>
      <p v-if="note" class="muted">{{ note }}</p>
    </div>
    <div class="panel_row_actions">
      <slot></slot>
    </div>
  </div>
</template>

<style scoped lang="scss">

.panel_row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px 24px;

  h3 {
    margin: 0;
    font-size: 14px;
  }
}

.panel_row_text {
  display: grid;
  flex: 1 1 220px;
  gap: 6px;
  min-width: 0;
}

.panel_row_actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

</style>
