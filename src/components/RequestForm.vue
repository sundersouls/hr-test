<script setup lang="ts">
import { reactive, ref } from 'vue'
import { Form, FormItem, Input, Select } from 'ant-design-vue'
import { RequestSchema, type RequestFormData } from '@/types/form'
import { useFormValidation } from '@/composables/useFormValidation'

const form = reactive<RequestFormData>({ type: 'vacation', comment: '' })
const formRef = ref()
const { buildRules, validate } = useFormValidation(RequestSchema)
const rules = buildRules(['type', 'comment'])

defineExpose({
  async validate(): Promise<RequestFormData> {
    await formRef.value?.validate()
    return await validate({ ...form })
  },
  reset() {
    Object.assign(form, { type: 'vacation', comment: '' })
    formRef.value?.resetFields()
  },
})
</script>

<template>
  <Form ref="formRef" :model="form" :rules="rules" layout="vertical">
    <FormItem label="Тип заявления *" name="type">
      <Select v-model:value="form.type" size="large">
        <Select.Option value="vacation">Отпуск</Select.Option>
        <Select.Option value="remote">Удалённая работа</Select.Option>
        <Select.Option value="certificate">Справка</Select.Option>
        <Select.Option value="other">Другое</Select.Option>
      </Select>
    </FormItem>
    <FormItem label="Комментарий *" name="comment">
      <Input.TextArea
        v-model:value="form.comment"
        :rows="4"
        placeholder="Опишите вашу просьбу (мин. 5 символов)"
        size="large"
        show-count
        :maxlength="500"
      />
    </FormItem>
  </Form>
</template>
