import axios from 'axios'

// 统一的 axios 实例：线上部署时把 VITE_API_BASE 设为后端接口地址（如 https://api.example.com）
const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || '/api',
  timeout: 15000,
})

request.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('接口请求失败：', error?.message, error?.response?.data)
    return Promise.reject(error)
  },
)

export default request
