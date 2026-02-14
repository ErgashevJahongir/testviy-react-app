import axios, { AxiosError } from "axios"

import { env } from "./env"

const handleResponseError = (error: AxiosError<{ detail?: string; message?: string }>) => {
  const serverMessage = error.response?.data?.detail || error.response?.data?.message
  if (serverMessage) {
    error.message = serverMessage
  }
  return Promise.reject(error)
}

export const api = axios.create({
  baseURL: env.api_url,
  headers: {
    "Content-Type": "application/json",
  },
})

api.interceptors.response.use((response) => response, handleResponseError)

export const reestrApi = axios.create({
  baseURL: env.reestr_api_url,
  headers: {
    "Content-Type": "application/json",
  },
})

reestrApi.interceptors.response.use((response) => response, handleResponseError)

export const internshipApi = axios.create({
  baseURL: env.internship_api_url,
  headers: {
    "Content-Type": "application/json",
  },
  auth: {
    username: env.internship_username,
    password: env.internship_password,
  },
})

internshipApi.interceptors.response.use((response) => response, handleResponseError)
