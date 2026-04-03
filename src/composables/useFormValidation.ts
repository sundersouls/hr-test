import type { ZodSchema, ZodIssue } from 'zod'

export function useFormValidation<T extends Record<string, unknown>>(schema: ZodSchema<T>) {
  async function validate(data: unknown): Promise<T> {
    const result = schema.safeParse(data)
    if (!result.success) {
      const messages = result.error.issues.map((i: ZodIssue) => i.message).join('\n')
      throw new Error(messages)
    }
    return result.data
  }

  function buildRules(fields: (keyof T)[]): Record<string, object[]> {
    const rules: Record<string, object[]> = {}
    for (const field of fields) {
      rules[field as string] = [
        {
          validator: async (_rule: unknown, value: unknown) => {
            const shape = (schema as any).shape
            const fieldSchema = shape?.[field as string]
            if (!fieldSchema) return
            const result = fieldSchema.safeParse(value)
            if (!result.success) {
              throw new Error(result.error.issues[0]?.message ?? 'Ошибка валидации')
            }
          },
          trigger: ['blur', 'change'],
        },
      ]
    }
    return rules
  }

  return { validate, buildRules }
}
