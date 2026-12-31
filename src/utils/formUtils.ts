import { FormSubmitResult } from '@globalTypes/formSubmitResult'
import { AxiosError } from 'axios'

export const getErrorSubmitResult = (error: AxiosError<string, any>): FormSubmitResult => ({
  answer:
    error?.response?.data === 'Forbidden'
      ? 'Your session was lost. Please save your work, log out and log back in, then try again.'
      : error?.response?.data || '',
  code: 'red',
})
