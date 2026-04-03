<script setup lang="ts">
import { reactive, ref } from 'vue'
import { Form, FormItem, Input } from 'ant-design-vue'
import { VacationSchema, type VacationFormData } from '@/types/form'
import { useFormValidation } from '@/composables/useFormValidation'

const form = reactive<VacationFormData>({ startDate: '', endDate: '', comment: '' })
const formRef = ref()
const { buildRules, validate } = useFormValidation(VacationSchema)
const rules = buildRules(['startDate', 'endDate'])

defineExpose({
  async validate(): Promise<VacationFormData> {
    await formRef.value?.validate()
    return await validate({ ...form })
  },
  reset() {
    Object.assign(form, { startDate: '', endDate: '', comment: '' })
    formRef.value?.resetFields()
  },
})
</script>

<template>
  <Form ref="formRef" :model="form" :rules="rules" layout="vertical">
    <FormItem label="Дата начала *" name="startDate">
      <Input v-model:value="form.startDate" type="date" size="large" />
    </FormItem>
    <FormItem label="Дата окончания *" name="endDate">
      <Input v-model:value="form.endDate" type="date" size="large" />
    </FormItem>
    <FormItem label="Комментарий" name="comment">
      <Input.TextArea
        v-model:value="form.comment"
        :rows="3"
        placeholder="Необязательно"
        size="large"
      />
    </FormItem>
  </Form>
</template>
