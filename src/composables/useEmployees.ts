import { ref, computed } from 'vue'
import { type Employee } from '@/types/general'
import { getEmployees } from '@/api/employees'

const PAGE_SIZE = 6

export function useEmployees() {
  const employees = ref<Employee[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const search = ref('')
  const filterDepartment = ref<string | undefined>(undefined)
  const filterStatus = ref<string | undefined>(undefined)
  const currentPage = ref(1)

  async function fetchEmployees() {
    loading.value = true
    error.value = null
    try {
      employees.value = await getEmployees()
    } catch (err: any) {
      error.value = err.message || 'Не удалось загрузить сотрудников'
    } finally {
      loading.value = false
    }
  }

  const filteredEmployees = computed(() => {
    return employees.value.filter((e) => {
      const matchesSearch = e.fullName.toLowerCase().includes(search.value.toLowerCase())
      const matchesDept = filterDepartment.value ? e.department === filterDepartment.value : true
      const matchesStatus = filterStatus.value ? e.status === filterStatus.value : true
      return matchesSearch && matchesDept && matchesStatus
    })
  })

  const totalFiltered = computed(() => filteredEmployees.value.length)

  const pagedEmployees = computed(() => {
    const start = (currentPage.value - 1) * PAGE_SIZE
    return filteredEmployees.value.slice(start, start + PAGE_SIZE)
  })

  function resetPage() {
    currentPage.value = 1
  }

  const departments = computed(() => [...new Set(employees.value.map((e) => e.department))])

  return {
    employees,
    filteredEmployees,
    pagedEmployees,
    totalFiltered,
    currentPage,
    pageSize: PAGE_SIZE,
    loading,
    error,
    search,
    filterDepartment,
    filterStatus,
    departments,
    fetchEmployees,
    resetPage,
  }
}
