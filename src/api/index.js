import axios from 'axios'
import { getToken } from '@/utils/auth'

// 👉 创建实例
const service = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 15000
})

// 👉 请求拦截
service.interceptors.request.use(
  (config) => {
    const token = getToken()

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => Promise.reject(error)
)

// 👉 响应拦截
service.interceptors.response.use(
  (response) => {
    const res = response.data

    // 👉 统一处理业务code
    if (res.code !== 0) {
      ElMessage.error(res.message || '请求失败')
      return Promise.reject(res)
    }

    return res.data
  },
  (error) => {
    console.error(error)

    if (error.response) {
      const status = error.response.status

      if (status === 401) {
        ElMessage.error('登录失效，请重新登录')
      } else if (status === 500) {
        ElMessage.error('服务器错误')
      }
    }

    return Promise.reject(error)
  }
)

export default service