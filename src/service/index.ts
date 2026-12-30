import axios, { AxiosRequestConfig, AxiosResponse } from 'axios'
import { decamelizeKeys, camelizeKeys } from 'humps'
import { message as Message } from 'antd'
import { ErrorCodeMessageMapping, ErrorCodeSuccess } from './constant'

export class BusinessError extends Error {
  public business: boolean

  public code: number

  public data?: any

  // public message: string

  constructor({
    code,
    message,
    data,
    business = true,
  }: {
    code: number
    message: string
    data?: any
    business?: boolean
  }) {
    super(message)
    this.business = business
    this.code = code
    this.data = data
    // this.message = message
  }
}

export interface ExtraRequestConfig {
  showErrorDialog?: boolean
}

export const createAxiosInstance = (config?: AxiosRequestConfig) => {
  const instance = axios.create({
    timeout: 60000, // 超时配置
    withCredentials: true, // 跨域携带cookie
    ...config, // 自定义配置覆盖基本配置
  })

  // 添加请求拦截器
  instance.interceptors.request.use(config => {
    const { data, params } = config
    return {
      ...config,
      data: data instanceof FormData ? data : decamelizeKeys(data),
      params: decamelizeKeys(params),
    }
  })

  // 添加响应拦截器
  instance.interceptors.response.use(
    response => {
      const { data } = response
      if (data?.code !== undefined && data.code !== ErrorCodeSuccess) {
        throw new BusinessError({
          code: data.code,
          message: ErrorCodeMessageMapping[data.code] || data.msg,
          data: camelizeKeys(data.data),
        })
      }
      return {
        ...response,
        data: camelizeKeys(data),
      }
    },
    error => {
      return Promise.reject(error)
    },
  )
  return instance
}

export const AxiosIntance = createAxiosInstance()

export default async function request<T = void>(
  config: AxiosRequestConfig = {},
  extraConfig: ExtraRequestConfig = {},
) {
  const { showErrorDialog = true } = extraConfig
  try {
    const response = await AxiosIntance.request(config)
    return response.data as Api.Response<T>
  } catch (error) {
    const { response, message } = error as any
    let messageShow = message

    if (response) {
      const { data } = response as AxiosResponse
      if (data?.msg) {
        messageShow = data?.msg
      }
    }

    if (showErrorDialog) {
      Message.error(messageShow)
    }

    throw error
  }
}
