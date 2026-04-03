import { apiClient } from './client'
import { type Employee, type Vacation, type EmployeeRequest } from '@/types/general'

export const getEmployees = async (): Promise<Employee[]> => {
  const res = await apiClient.get<Employee[]>('/employees')
  return res.data
}

export const getEmployeeById = async (id: number | string): Promise<Employee> => {
  const res = await apiClient.get<Employee>(`/employees/${id}`)
  return res.data
}

export const updateEmployee = async (
  id: number | string,
  data: Partial<Employee>,
): Promise<Employee> => {
  const res = await apiClient.patch<Employee>(`/employees/${id}`, data)
  return res.data
}

export const getVacationsByEmployee = async (employeeId: number): Promise<Vacation[]> => {
  const res = await apiClient.get<Vacation[]>(`/vacations?employeeId=${employeeId}`)
  return res.data
}

export const createVacation = async (data: Omit<Vacation, 'id'>): Promise<Vacation> => {
  const res = await apiClient.post<Vacation>('/vacations', data)
  return res.data
}

export const getRequestsByEmployee = async (employeeId: number): Promise<EmployeeRequest[]> => {
  const res = await apiClient.get<EmployeeRequest[]>(`/requests?employeeId=${employeeId}`)
  return res.data
}

export const createRequest = async (
  data: Omit<EmployeeRequest, 'id'>,
): Promise<EmployeeRequest> => {
  const res = await apiClient.post<EmployeeRequest>('/requests', data)
  return res.data
}
