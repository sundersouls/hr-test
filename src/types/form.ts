import { z } from 'zod'

export const EmployeeSchema = z.object({
  fullName: z
    .string()
    .min(1, 'Введите ФИО')
    .min(2, 'ФИО должно содержать минимум 2 символа')
    .max(100, 'ФИО слишком длинное'),

  position: z.string().min(1, 'Введите должность').min(2, 'Минимум 2 символа'),

  department: z.string().min(1, 'Выберите или введите отдел'),

  phone: z
    .string()
    .optional()
    .refine(
      (val) => !val || /^[\+\d][\d\s\-\(\)]{6,20}$/.test(val),
      'Некорректный формат телефона',
    ),

  email: z.string().min(1, 'Введите email').email('Некорректный email адрес'),

  hireDate: z
    .string()
    .optional()
    .refine((val) => !val || !isNaN(Date.parse(val)), 'Некорректная дата'),

  status: z.enum(['active', 'inactive'], {
    message: 'Выберите статус',
  }),
})

export type EmployeeFormData = z.infer<typeof EmployeeSchema>

export const VacationSchema = z
  .object({
    startDate: z
      .string()
      .min(1, 'Укажите дату начала')
      .refine((val) => !isNaN(Date.parse(val)), 'Некорректная дата'),

    endDate: z
      .string()
      .min(1, 'Укажите дату окончания')
      .refine((val) => !isNaN(Date.parse(val)), 'Некорректная дата'),

    comment: z.string().max(500, 'Комментарий слишком длинный').optional(),
  })
  .refine((data) => new Date(data.endDate) >= new Date(data.startDate), {
    message: 'Дата окончания не может быть раньше даты начала',
    path: ['endDate'],
  })

export type VacationFormData = z.infer<typeof VacationSchema>

export const RequestSchema = z.object({
  type: z.enum(['vacation', 'remote', 'certificate', 'other'], {
    message: 'Выберите тип заявления',
  }),

  comment: z
    .string()
    .min(1, 'Введите комментарий')
    .min(5, 'Комментарий слишком короткий (мин. 5 символов)')
    .max(500, 'Комментарий слишком длинный'),
})

export type RequestFormData = z.infer<typeof RequestSchema>
