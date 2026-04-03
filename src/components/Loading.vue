<script setup lang="ts">
import { Spin } from 'ant-design-vue'

defineProps<{ tip?: string }>()
</script>

<template>
  <div class="page-loader">
    <Spin size="large" :tip="tip ?? 'Загрузка...'" />
  </div>
</template>

<style scoped>
.page-loader {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 320px;
  gap: 16px;
}
</style>
