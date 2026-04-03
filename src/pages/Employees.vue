<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { Input, Select, Pagination, Empty } from 'ant-design-vue'
import { useEmployees } from '@/composables/useEmployees'
import PageLoader from '@/components/Loading.vue'
import PageError from '@/components/PageError.vue'
import StatusBadge from '@/components/StatusBadge.vue'

const {
  pagedEmployees,
  totalFiltered,
  currentPage,
  pageSize,
  loading,
  error,
  search,
  filterDepartment,
  filterStatus,
  departments,
  fetchEmployees,
  resetPage,
} = useEmployees()

onMounted(fetchEmployees)

watch([search, filterDepartment, filterStatus], resetPage)

const initials = (name: string) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
</script>

<template>
  <div class="page">
    <div class="page-header">
      <h1 class="page-title">Сотрудники</h1>
      <span v-if="!loading && !error" class="page-count">{{ totalFiltered }} чел.</span>
    </div>

    <div class="filters">
      <Input
        v-model:value="search"
        placeholder="Поиск по имени..."
        allow-clear
        size="large"
        class="filter-search"
      />
      <Select
        v-model:value="filterDepartment"
        placeholder="Все отделы"
        allow-clear
        size="large"
        class="filter-select"
      >
        <Select.Option v-for="dept in departments" :key="dept" :value="dept">
          {{ dept }}
        </Select.Option>
      </Select>
      <Select
        v-model:value="filterStatus"
        placeholder="Все статусы"
        allow-clear
        size="large"
        class="filter-select"
      >
        <Select.Option value="active">Активен</Select.Option>
        <Select.Option value="inactive">Неактивен</Select.Option>
      </Select>
    </div>

    <PageLoader v-if="loading" />
    <PageError v-else-if="error" :message="error" @retry="fetchEmployees" />

    <template v-else>
      <div v-if="pagedEmployees.length === 0" class="empty-wrap">
        <Empty description="Сотрудники не найдены" />
      </div>

      <div v-else class="employee-grid">
        <RouterLink
          v-for="emp in pagedEmployees"
          :key="emp.id"
          :to="`/employees/${emp.id}`"
          class="employee-card"
        >
          <div class="card-top">
            <div class="avatar">{{ initials(emp.fullName) }}</div>
            <StatusBadge :status="emp.status" type="employee" />
          </div>

          <p class="card-name">{{ emp.fullName }}</p>
          <p class="card-position">{{ emp.position }}</p>

          <div class="card-footer">
            <span class="card-dept">Департамент: {{ emp.department }}</span>
            <span class="card-email">Email: {{ emp.email }}</span>
          </div>
        </RouterLink>
      </div>

      <div v-if="totalFiltered > pageSize" class="pagination-wrap">
        <Pagination
          v-model:current="currentPage"
          :total="totalFiltered"
          :page-size="pageSize"
          :show-size-changer="false"
          show-less-items
        />
      </div>
    </template>
  </div>
</template>

<style scoped>
.page {
  max-width: 1100px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 20px;
}

.page-title {
  font-size: 24px;
  font-weight: 700;
  margin: 0;
}

.page-count {
  font-size: 14px;
  color: #888;
}

.filters {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.filter-search {
  flex: 1;
  min-width: 200px;
}
.filter-select {
  width: 180px;
}

.employee-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.employee-card {
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid var(--color-border, #e8e8e8);
  background: var(--color-background-soft, #fafafa);
  text-decoration: none;
  color: inherit;
  overflow: hidden;
  min-width: 0;
  transition:
    box-shadow 0.2s,
    border-color 0.2s;
  gap: 4px;
}

.employee-card:hover {
  border-color: #1677ff;
  box-shadow: 0 4px 16px rgba(22, 119, 255, 0.12);
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
  min-width: 0;
}

.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #1677ff;
  color: #fff;
  font-weight: 700;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.card-name {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
}

.card-position {
  margin: 0;
  font-size: 13px;
  color: #888;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
}

.card-footer {
  display: flex;
  flex-direction: column;
  gap: 2px;
  border-top: 1px solid var(--color-border, #f0f0f0);
  padding-top: 12px;
  font-size: 12px;
  color: #aaa;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.empty-wrap {
  padding: 60px 0;
}

.pagination-wrap {
  display: flex;
  justify-content: center;
  margin-top: 32px;
}

@media (max-width: 900px) {
  .employee-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 540px) {
  .employee-grid {
    grid-template-columns: 1fr;
  }
  .filter-select {
    width: 100%;
  }
  .page-title {
    font-size: 20px;
  }
}
</style>
