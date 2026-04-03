<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { Card, Button, Breadcrumb, Avatar } from 'ant-design-vue'
import {
  EditOutlined,
  CalendarOutlined,
  FileTextOutlined,
  MailOutlined,
  PhoneOutlined,
  BankOutlined,
  CalendarFilled,
} from '@ant-design/icons-vue'
import { getEmployeeById } from '@/api/employees'
import { type Employee } from '@/types/general'
import PageLoader from '@/components/Loading.vue'
import PageError from '@/components/PageError.vue'
import StatusBadge from '@/components/StatusBadge.vue'

const route = useRoute()
const router = useRouter()

const employee = ref<Employee | null>(null)
const loading = ref(false)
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

const initials = (name: string) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

const formatDate = (d: string) =>
  d
    ? new Date(d).toLocaleDateString('ru-RU', { day: '2-digit', month: 'long', year: 'numeric' })
    : '—'
</script>

<template>
  <div class="page">
    <Breadcrumb class="breadcrumb">
      <Breadcrumb.Item><RouterLink to="/employees">Сотрудники</RouterLink></Breadcrumb.Item>
      <Breadcrumb.Item>{{ employee?.fullName ?? '...' }}</Breadcrumb.Item>
    </Breadcrumb>

    <PageLoader v-if="loading" />
    <PageError v-else-if="error" :message="error" @retry="load" />

    <template v-else-if="employee">
      <Card class="profile-card">
        <div class="profile-layout">
          <div class="profile-left">
            <Avatar :size="68" class="avatar">{{ initials(employee.fullName) }}</Avatar>
            <div>
              <h2 class="name">{{ employee.fullName }}</h2>
              <p class="position">{{ employee.position }}</p>
              <StatusBadge :status="employee.status" type="employee" />
            </div>
          </div>
          <Button
            type="primary"
            size="large"
            @click="router.push(`/employees/${employee.id}/edit`)"
          >
            <template #icon><EditOutlined /></template>
            Редактировать
          </Button>
        </div>
      </Card>

      <Card title="Информация" class="info-card">
        <div class="info-grid">
          <div class="info-item">
            <BankOutlined class="info-icon" />
            <div>
              <p class="info-label">Отдел</p>
              <p class="info-value">{{ employee.department }}</p>
            </div>
          </div>
          <div class="info-item">
            <MailOutlined class="info-icon" />
            <div>
              <p class="info-label">Email</p>
              <a :href="`mailto:${employee.email}`" class="info-value">{{ employee.email }}</a>
            </div>
          </div>
          <div class="info-item">
            <PhoneOutlined class="info-icon" />
            <div>
              <p class="info-label">Телефон</p>
              <p class="info-value">{{ employee.phone || '—' }}</p>
            </div>
          </div>
          <div class="info-item">
            <CalendarFilled class="info-icon" />
            <div>
              <p class="info-label">Дата приема</p>
              <p class="info-value">{{ formatDate(employee.hireDate) }}</p>
            </div>
          </div>
        </div>
      </Card>

      <div class="subnav">
        <RouterLink :to="`/employees/${employee.id}/vacations`" class="subnav-card">
          <CalendarOutlined class="subnav-icon" />
          <div>
            <p class="subnav-title">Отпуска</p>
            <p class="subnav-desc">Заявки на отпуск</p>
          </div>
        </RouterLink>
        <RouterLink :to="`/employees/${employee.id}/requests`" class="subnav-card">
          <FileTextOutlined class="subnav-icon" />
          <div>
            <p class="subnav-title">Заявления</p>
            <p class="subnav-desc">Документы и заявки</p>
          </div>
        </RouterLink>
      </div>
    </template>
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

.profile-card {
  margin-bottom: 16px;
}
.profile-layout {
  display: flex;
  justify-content: space-between;
  align-items: center;
  overflow: hidden;
  gap: 16px;
  flex-wrap: wrap;
}
.profile-left {
  display: flex;
  align-items: center;
  gap: 16px;
}
.profile-left > div {
  min-width: 0;
}
.avatar {
  background: #1677ff;
  font-size: 22px;
  font-weight: 700;
  flex-shrink: 0;
}
.name {
  margin: 0 0 4px;
  font-size: 20px;
  font-weight: 700;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.position {
  margin: 0 0 8px;
  color: #888;
  font-size: 14px;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.info-card {
  margin-bottom: 16px;
}
.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}
.info-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}
.info-icon {
  font-size: 18px;
  color: #1677ff;
  margin-top: 2px;
  flex-shrink: 0;
}
.info-label {
  margin: 0;
  font-size: 11px;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.info-value {
  margin: 2px 0 0;
  font-size: 15px;
  font-weight: 500;
  overflow-wrap: anywhere;
}

.subnav {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}
.subnav-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  border-radius: 10px;
  border: 1px solid var(--color-border, #e8e8e8);
  background: var(--color-background-soft, #fafafa);
  text-decoration: none;
  color: inherit;
  transition: all 0.2s;
  min-height: 60px;
}
.subnav-card:hover {
  border-color: #1677ff;
  box-shadow: 0 2px 8px rgba(22, 119, 255, 0.15);
}
.subnav-icon {
  font-size: 28px;
  color: #1677ff;
}
.subnav-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}
.subnav-desc {
  margin: 2px 0 0;
  font-size: 13px;
  color: #888;
}

@media (max-width: 600px) {
  .info-grid {
    grid-template-columns: 1fr;
  }
  .subnav {
    grid-template-columns: 1fr;
  }
  .profile-layout {
    flex-direction: column;
    align-items: flex-start;
  }
  .profile-layout .ant-btn {
    width: 100%;
  }
}
</style>
