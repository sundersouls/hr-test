<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { Card, Button, Select, Tag, Modal, Empty, Breadcrumb, message, Input } from 'ant-design-vue'
import { PlusOutlined, FileTextOutlined } from '@ant-design/icons-vue'
import { getRequestsByEmployee, createRequest, getEmployeeById } from '@/api/employees'
import { type EmployeeRequest, type Employee } from '@/types/general'
import PageLoader from '@/components/Loading.vue'
import PageError from '@/components/PageError.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import RequestForm from '@/components/RequestForm.vue'

const route = useRoute()
const employeeId = Number(route.params.id)

const employee = ref<Employee | null>(null)
const requests = ref<EmployeeRequest[]>([])
const loading = ref(false)
const error = ref<string | null>(null)
const filterStatus = ref<string | undefined>(undefined)
const showModal = ref(false)
const saving = ref(false)
const formRef = ref()
const search = ref('')

const typeLabels: Record<string, string> = {
  vacation: 'Отпуск',
  remote: 'Удалённая работа',
  certificate: 'Справка',
  other: 'Другое',
}

const filteredRequests = computed(() => {
  let list = requests.value
  if (search.value.trim()) {
    const q = search.value.toLowerCase()
    list = list.filter(
      (r) =>
        r.comment.toLowerCase().includes(q) ||
        r.createdAt.toLowerCase().includes(q) ||
        r.type.toLowerCase().includes(q),
    )
  }
  if (filterStatus.value) {
    list = list.filter((r) => r.status === filterStatus.value)
  }
  return list
})

async function load() {
  loading.value = true
  error.value = null
  try {
    const [emp, reqs] = await Promise.all([
      getEmployeeById(employeeId),
      getRequestsByEmployee(employeeId),
    ])
    employee.value = emp
    requests.value = reqs
  } catch (err: any) {
    error.value = err.message || 'Ошибка загрузки'
  } finally {
    loading.value = false
  }
}

onMounted(load)

async function handleCreate() {
  let data: any
  try {
    data = await formRef.value.validate()
  } catch {
    return
  }

  saving.value = true
  try {
    const created = await createRequest({
      employeeId,
      ...data,
      createdAt: new Date().toISOString().slice(0, 10),
      status: 'new',
    })
    requests.value.unshift(created)
    showModal.value = false
    formRef.value.reset()
    message.success('Заявление создано')
  } catch (err: any) {
    message.error(err.message || 'Ошибка создания')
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
        <RouterLink :to="`/employees/${employeeId}`">{{
          employee?.fullName?.slice(0, 10) ?? '...'
        }}</RouterLink>
      </Breadcrumb.Item>
      <Breadcrumb.Item>Заявления</Breadcrumb.Item>
    </Breadcrumb>

    <PageLoader v-if="loading" />
    <PageError v-else-if="error" :message="error" @retry="load" />

    <template v-else>
      <Card>
        <template #title>Заявления</template>
        <template #extra>
          <div class="card-extra">
            <Input
              v-model:value="search"
              placeholder="Поиск (тип, дата, комментарий)"
              allow-clear
              size="large"
              class="extra-search"
            />
            <Select
              v-model:value="filterStatus"
              placeholder="Все статусы"
              allow-clear
              style="width: 180px"
            >
              <Select.Option value="new">Новое</Select.Option>
              <Select.Option value="in_review">На рассмотрении</Select.Option>
              <Select.Option value="approved">Одобрено</Select.Option>
              <Select.Option value="rejected">Отклонено</Select.Option>
            </Select>
            <Button type="primary" size="large" @click="showModal = true">
              <template #icon><PlusOutlined /></template>
              Добавить
            </Button>
          </div>
        </template>

        <Empty v-if="filteredRequests.length === 0" description="Нет заявлений" />

        <div v-else class="request-list">
          <div v-for="req in filteredRequests" :key="req.id" class="request-card">
            <div class="rc-grid">
              <div class="rc-row">
                <span class="rc-field">Тип</span>
                <span class="rc-value rc-value-ellipsis">
                  <FileTextOutlined class="rc-icon" />
                  {{ typeLabels[req.type] ?? req.type }}
                </span>
              </div>
              <div class="rc-row">
                <span class="rc-field">Статус</span>
                <span class="rc-value"><StatusBadge :status="req.status" type="request" /></span>
              </div>
              <div class="rc-row">
                <span class="rc-field">Дата</span>
                <span class="rc-value rc-date">{{ req.createdAt }}</span>
              </div>
              <div class="rc-row">
                <span class="rc-field">Коммент</span>
                <span class="rc-value rc-comment">{{ req.comment }}</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </template>

    <Modal
      v-model:open="showModal"
      title="Новое заявление"
      :confirm-loading="saving"
      ok-text="Создать"
      cancel-text="Отмена"
      @ok="handleCreate"
      @cancel="formRef?.reset()"
    >
      <RequestForm ref="formRef" />
    </Modal>
  </div>
</template>

<style scoped>
.page {
  max-width: 860px;
  margin: 0 auto;
}
.breadcrumb {
  margin-bottom: 20px;
  overflow: hidden;
}
.card-extra {
  display: flex;
  padding-top: 12px;
  padding-bottom: 12px;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
}
.extra-search {
  min-width: 220px;
  flex: 1;
}

.request-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.request-card {
  padding: 16px;
  border: 1px solid var(--color-border, #e8e8e8);
  border-radius: 10px;
  transition: box-shadow 0.2s;
  overflow: hidden;
  min-width: 0;
}
.request-card:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}
.rc-grid {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.rc-row {
  display: grid;
  grid-template-columns: 30% 1fr;
  gap: 10px;
  align-items: start;
}
.rc-field {
  font-size: 12px;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding-top: 2px;
}
.rc-value {
  min-width: 0;
}
.rc-icon {
  color: #1677ff;
  font-size: 16px;
}
.rc-value-ellipsis {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  font-size: 15px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.rc-comment {
  color: var(--color-text, #333);
  font-size: 14px;
  overflow-wrap: anywhere;
}
.rc-date {
  font-size: 12px;
  color: #aaa;
}

@media (max-width: 600px) {
  .card-extra {
    flex-direction: column;
    align-items: stretch;
  }
  .card-extra .ant-select {
    width: 100% !important;
  }
  .card-extra :deep(.ant-btn) {
    width: 100%;
  }
  .extra-search {
    width: 100%;
  }
}
</style>
