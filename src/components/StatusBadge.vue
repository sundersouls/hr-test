<script setup lang="ts">
import { Tag } from 'ant-design-vue'
import { computed } from 'vue'

const props = defineProps<{
  status: string
  type?: 'employee' | 'vacation' | 'request'
}>()

const config = computed(() => {
  const maps: Record<string, Record<string, { color: string; label: string }>> = {
    employee: {
      active: { color: 'green', label: 'Активен' },
      inactive: { color: 'red', label: 'Неактивен' },
    },
    vacation: {
      pending: { color: 'orange', label: 'На рассмотрении' },
      approved: { color: 'green', label: 'Одобрено' },
      rejected: { color: 'red', label: 'Отклонено' },
    },
    request: {
      new: { color: 'blue', label: 'Новое' },
      in_review: { color: 'orange', label: 'На рассмотрении' },
      approved: { color: 'green', label: 'Одобрено' },
      rejected: { color: 'red', label: 'Отклонено' },
    },
  }
  const map = maps[props.type ?? 'employee'] ?? {}
  return map[props.status] ?? { color: 'default', label: props.status }
})
</script>

<template>
  <Tag :color="config.color">{{ config.label }}</Tag>
</template>
