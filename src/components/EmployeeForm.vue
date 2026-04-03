<script setup lang="ts">
import { reactive, watch, ref } from 'vue'
import { Form, FormItem, Input, Select, Button } from 'ant-design-vue'
import { SaveOutlined, ArrowLeftOutlined } from '@ant-design/icons-vue'
import { type Employee } from '@/types/general'
import { EmployeeSchema, type EmployeeFormData } from '@/types/form'
import { useFormValidation } from '@/composables/useFormValidation'

const props = defineProps<{ initial: Employee; saving: boolean }>()
const emit = defineEmits<{ submit: [data: EmployeeFormData]; cancel: [] }>()

const form = reactive<EmployeeFormData>({
  fullName: props.initial.fullName,
  position: props.initial.position,
  department: props.initial.department,
  phone: props.initial.phone ?? '',
  email: props.initial.email,
  hireDate: props.initial.hireDate ?? '',
  status: props.initial.status,
})

watch(
  () => props.initial,
  (val) => Object.assign(form, val),
)

const { buildRules, validate } = useFormValidation(EmployeeSchema)
const rules = buildRules([
  'fullName',
  'position',
  'department',
  'phone',
  'email',
  'hireDate',
  'status',
])

const formRef = ref()

async function handleSubmit() {
  try {
    await formRef.value?.validate()
    const parsed = await validate({ ...form })
    emit('submit', parsed)
  } catch (e: any) {
    // Field-level errors are shown by Ant Design automatically.
    // Cross-field errors (e.g. date range) surface here if needed.
  }
}
</script>

<template>
  <Form ref="formRef" :model="form" :rules="rules" layout="vertical" @finish="handleSubmit">
    <div class="form-grid">
      <FormItem label="ФИО *" name="fullName">
        <Input v-model:value="form.fullName" placeholder="Иванов Иван Иванович" size="large" />
      </FormItem>

      <FormItem label="Должность *" name="position">
        <Input v-model:value="form.position" placeholder="Frontend Developer" size="large" />
      </FormItem>

      <FormItem label="Отдел *" name="department">
        <Input v-model:value="form.department" placeholder="Development" size="large" />
      </FormItem>

      <FormItem label="Телефон" name="phone">
        <Input v-model:value="form.phone" placeholder="+7 (999) 123-45-67" size="large" />
      </FormItem>

      <FormItem label="Email *" name="email">
        <Input v-model:value="form.email" placeholder="email@example.com" size="large" />
      </FormItem>

      <FormItem label="Дата приема" name="hireDate">
        <Input v-model:value="form.hireDate" type="date" size="large" />
      </FormItem>

      <FormItem label="Статус *" name="status" class="full-width">
        <Select v-model:value="form.status" size="large" placeholder="Выберите статус">
          <Select.Option value="active">Активен</Select.Option>
          <Select.Option value="inactive">Неактивен</Select.Option>
        </Select>
      </FormItem>
    </div>

    <div class="form-actions">
      <Button size="large" :disabled="saving" @click="emit('cancel')">
        <template #icon><ArrowLeftOutlined /></template>
        Отмена
      </Button>
      <Button type="primary" size="large" html-type="submit" :loading="saving" :disabled="saving">
        <template #icon><SaveOutlined /></template>
        {{ saving ? 'Сохранение...' : 'Сохранить' }}
      </Button>
    </div>
  </Form>
</template>

<style scoped>
.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0 24px;
}
.full-width {
  grid-column: 1 / -1;
}
.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 8px;
  padding-top: 16px;
  border-top: 1px solid var(--color-border, #f0f0f0);
  flex-wrap: wrap;
}
@media (max-width: 600px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
  .form-actions {
    flex-direction: column-reverse;
  }
  .form-actions :deep(.ant-btn) {
    width: 100%;
  }
}
</style>
