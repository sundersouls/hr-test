export type Theme = 'light' | 'dark'

export type EmployeeStatus = 'active' | 'inactive'

export type Employee = {
  id: number | string
  fullName: string
  position: string
  phone: string
  department: string
  email: string
  hireDate: string
  status: EmployeeStatus
}

export type VacationStatus = 'pending' | 'approved' | 'rejected'

export interface Vacation {
  id: number | string
  employeeId: number
  startDate: string
  endDate: string
  days: number
  status: VacationStatus
  comment: string
}

export type RequestType = 'vacation' | 'remote' | 'certificate' | 'other'
export type RequestStatus = 'new' | 'in_review' | 'approved' | 'rejected'

export interface EmployeeRequest {
  id: number | string
  employeeId: number
  type: RequestType
  createdAt: string
  status: RequestStatus
  comment: string
}
