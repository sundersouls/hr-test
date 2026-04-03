<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { Card, Breadcrumb, message } from 'ant-design-vue'
import { getEmployeeById, updateEmployee } from '@/api/employees'
import { type Employee } from '@/types/general'
import PageLoader from '@/components/Loading.vue'
import PageError from '@/components/PageError.vue'
import EmployeeForm from '@/components/EmployeeForm.vue'

const route = useRoute()
const router = useRouter()

const employee = ref<Employee | null>(null)
const loading = ref(false)
const saving = ref(false)
const error = ref<string | null>(null)

async function load() {
  loading.value = true
  error.value = null
  try {
    employee.value = await getEmployeeById(String(route.params.id))
  } catch (err: any) {
    error.value = err.message || 'Не удалось загрузить данные'
  } finally {
    loading.value = false
  }
}

onMounted(load)

async function handleSubmit(data: Partial<Employee>) {
  saving.value = true
  try {
    await updateEmployee(String(route.params.id), data)
    message.success('Данные сохранены')
    router.push(`/employees/${route.params.id}`)
  } catch (err: any) {
    message.error(err.message || 'Не удалось сохранить')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="page">
    <Breadcrumb class="breadcrumb">
      <Breadcrumb.Item><RouterLink to="/employees">Сотрудники</RouterLink></Breadcrumb.Item>
      <Breadcrumb.Item>
        <RouterLink :to="`/employees/${route.params.id}`">Карточка</RouterLink>
      </Breadcrumb.Item>
      <Breadcrumb.Item>Редактирование</Breadcrumb.Item>
    </Breadcrumb>

    <PageLoader v-if="loading" />
    <PageError v-else-if="error" :message="error" @retry="load" />

    <Card v-else-if="employee" title="Редактирование сотрудника">
      <EmployeeForm
        :initial="employee"
        :saving="saving"
        @submit="handleSubmit"
        @cancel="router.push(`/employees/${route.params.id}`)"
      />
    </Card>
  </div>
</template>

<style scoped>
.page {
  max-width: 860px;
  margin: 0 auto;
}
.breadcrumb {
  margin-bottom: 20px;
}
</style>
