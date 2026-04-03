<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import {
  Card,
  Table,
  Button,
  Select,
  Modal,
  Empty,
  Breadcrumb,
  message,
  Input,
} from 'ant-design-vue'
import { PlusOutlined, CalendarOutlined } from '@ant-design/icons-vue'
import { getVacationsByEmployee, createVacation, getEmployeeById } from '@/api/employees'
import { type Vacation, type Employee } from '@/types/general'
import PageLoader from '@/components/Loading.vue'
import PageError from '@/components/PageError.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import VacationForm from '@/components/VacationForm.vue'

const route = useRoute()
const employeeId = Number(route.params.id)

const employee = ref<Employee | null>(null)
const vacations = ref<Vacation[]>([])
const loading = ref(false)
const error = ref<string | null>(null)
const filterStatus = ref<string | undefined>(undefined)
const search = ref('')
const showModal = ref(false)
const saving = ref(false)
const formRef = ref()

const filteredVacations = computed(() => {
  let list = vacations.value
  if (search.value.trim()) {
    const q = search.value.toLowerCase()
    list = list.filter(
      (v) =>
        v.startDate.toLowerCase().includes(q) ||
        v.endDate.toLowerCase().includes(q) ||
        String(v.days).includes(q) ||
        v.comment?.toLowerCase().includes(q),
    )
  }
  if (filterStatus.value) {
    list = list.filter((v) => v.status === filterStatus.value)
  }
  return list
})

async function load() {
  loading.value = true
  error.value = null
  try {
    const [emp, vac] = await Promise.all([
      getEmployeeById(employeeId),
      getVacationsByEmployee(employeeId),
    ])
    employee.value = emp
    vacations.value = vac
  } catch (err: any) {
    error.value = err.message || 'Ошибка загрузки'
  } finally {
    loading.value = false
  }
}

onMounted(load)

const calcDays = (s: string, e: string) =>
  Math.max(0, Math.ceil((new Date(e).getTime() - new Date(s).getTime()) / 86400000) + 1)

async function handleCreate() {
  let data: any
  try {
    data = await formRef.value.validate()
  } catch {
    return
  }

  saving.value = true
  try {
    const created = await createVacation({
      employeeId,
      ...data,
      days: calcDays(data.startDate, data.endDate),
      status: 'pending',
    })
    vacations.value.push(created)
    showModal.value = false
    formRef.value.reset()
    message.success('Заявка создана')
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
      <Breadcrumb.Item>Отпуска</Breadcrumb.Item>
    </Breadcrumb>

    <PageLoader v-if="loading" />
    <PageError v-else-if="error" :message="error" @retry="load" />

    <template v-else>
      <Card>
        <template #title>Отпуска</template>
        <template #extra>
          <div class="card-extra">
            <Input
              v-model:value="search"
              placeholder="Поиск (даты, дни, комментарий)"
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
              <Select.Option value="pending">На рассмотрении</Select.Option>
              <Select.Option value="approved">Одобрено</Select.Option>
              <Select.Option value="rejected">Отклонено</Select.Option>
            </Select>
            <Button type="primary" size="large" @click="showModal = true">
              <template #icon><PlusOutlined /></template>
              Добавить
            </Button>
          </div>
        </template>

        <Table
          class="desktop-table"
          :dataSource="filteredVacations"
          rowKey="id"
          :pagination="false"
          :scroll="{ x: true }"
        >
          <Table.Column title="Начало" data-index="startDate" :width="140" />
          <Table.Column title="Окончание" data-index="endDate" :width="140" />
          <Table.Column title="Дней" data-index="days" :width="90" />
          <Table.Column title="Статус" data-index="status" :width="150">
            <template #default="{ text }">
              <StatusBadge :status="text" type="vacation" />
            </template>
          </Table.Column>
          <Table.Column title="Комментарий" data-index="comment">
            <template #default="{ text }">
              <span class="cell-wrap">{{ text }}</span>
            </template>
          </Table.Column>
        </Table>

        <div class="mobile-list">
          <Empty v-if="filteredVacations.length === 0" description="Нет заявок на отпуск" />
          <div v-for="v in filteredVacations" :key="v.id" class="vacation-card">
            <div class="vc-header">
              <div class="vc-row">
                <span class="vc-label">Период</span>
                <span class="vc-value vc-value-ellipsis">
                  <CalendarOutlined class="vc-icon" />
                  {{ v.startDate }} — {{ v.endDate }}
                </span>
              </div>
              <div class="vc-row">
                <span class="vc-label">Дней</span>
                <span class="vc-value">{{ v.days }} дн.</span>
              </div>
              <div class="vc-row">
                <span class="vc-label">Статус</span>
                <span class="vc-value"><StatusBadge :status="v.status" type="vacation" /></span>
              </div>
            </div>
            <div v-if="v.comment" class="vc-row vc-comment-row">
              <span class="vc-label">Комментарий</span>
              <span class="vc-value vc-comment">{{ v.comment }}</span>
            </div>
          </div>
        </div>
      </Card>
    </template>

    <Modal
      v-model:open="showModal"
      title="Новый отпуск"
      :confirm-loading="saving"
      ok-text="Создать"
      cancel-text="Отмена"
      @ok="handleCreate"
      @cancel="formRef?.reset()"
    >
      <VacationForm ref="formRef" />
    </Modal>
  </div>
</template>

<style scoped>
.page {
  max-width: 960px;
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

.desktop-table {
  display: block;
}
.desktop-table :deep(.ant-table) {
  table-layout: fixed;
}
.desktop-table :deep(.ant-table-cell) {
  white-space: nowrap;
}
.desktop-table :deep(.ant-table-cell .cell-wrap) {
  display: block;
  white-space: normal;
  word-break: break-word;
}
.mobile-list {
  display: none;
}

.vacation-card {
  padding: 14px 0;
  border-bottom: 1px solid var(--color-border, #f0f0f0);
}
.vacation-card:last-child {
  border-bottom: none;
}
.vc-header {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 6px;
}
.vc-row {
  display: grid;
  grid-template-columns: 30% 1fr;
  gap: 10px;
  align-items: center;
}
.vc-label {
  font-size: 12px;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.vc-value {
  min-width: 0;
}
.vc-value-ellipsis {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 600;
}
.vc-icon {
  color: #1677ff;
}
.vc-comment {
  color: #888;
  font-size: 13px;
  overflow-wrap: anywhere;
}
.vc-comment-row {
  margin-top: 6px;
}

@media (max-width: 768px) {
  .desktop-table {
    display: none;
  }
  .mobile-list {
    display: block;
  }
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
