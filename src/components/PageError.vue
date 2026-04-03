<script setup lang="ts">
import { Button, Result } from 'ant-design-vue'
import { ReloadOutlined } from '@ant-design/icons-vue'

defineProps<{
  message?: string
}>()

const emit = defineEmits<{
  retry: []
}>()
</script>

<template>
  <Result
    status="500"
    title="Что-то пошло не так"
    :sub-title="message ?? 'Не удалось загрузить данные. Попробуйте ещё раз.'"
  >
    <template #extra>
      <Button type="primary" @click="emit('retry')">
        <template #icon><ReloadOutlined /></template>
        Повторить
      </Button>
    </template>
  </Result>
</template>
