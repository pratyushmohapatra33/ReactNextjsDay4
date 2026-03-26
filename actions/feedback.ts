'use server'

import { revalidatePath } from 'next/cache'

export type Feedback = {
  name: string
  employeeId: string
  message: string
  submittedAt: string
}

export type FormState = {
  errors?: {
    name?: string
    employeeId?: string
    message?: string
  }
  success?: boolean
  submitted?: Feedback
  submissionId?: number
}

// In-memory store (resets on server restart — fine for this demo)
const feedbacks: Feedback[] = []

export async function submitFeedback(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const name = (formData.get('name') as string) ?? ''
  const employeeId = (formData.get('employeeId') as string) ?? ''
  const message = (formData.get('message') as string) ?? ''

  const errors: FormState['errors'] = {}

  if (!name.trim()) errors.name = 'Name is required.'
  if (!employeeId.trim()) errors.employeeId = 'Employee ID is required.'
  if (message.length < 30)
    errors.message = 'Feedback message must be at least 30 characters long.'

  if (Object.keys(errors).length > 0) {
    return { errors }
  }

  const feedback: Feedback = {
    name: name.trim(),
    employeeId: employeeId.trim(),
    message: message.trim(),
    submittedAt: new Date().toISOString(),
  }

  feedbacks.push(feedback)
  revalidatePath('/')

  return { success: true, submitted: feedback, submissionId: Date.now() }
}

export async function getFeedbacks(): Promise<Feedback[]> {
  return [...feedbacks]
}
