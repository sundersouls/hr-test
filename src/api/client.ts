import axios from 'axios'

export const apiClient = axios.create({
  baseURL: 'http://localhost:3001',
  timeout: 10000,
})

apiClient.interceptors.request.use(
  (config) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (Math.random() < 0.2) {
          reject({
            isAxiosError: true,
            message: 'Ошибка сервера (500): Internal Server Error',
            response: { status: 500 },
          })
        } else {
          resolve(config)
        }
      }, 1200)
    })
  },
  (error) => Promise.reject(error),
)

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status
    if (status === 404) error.message = 'Запись не найдена (404)'
    else if (status === 500) error.message = 'Ошибка сервера (500)'
    else if (!error.response) error.message = 'Нет соединения с сервером'
    return Promise.reject(error)
  },
)
