import { api } from "@/lib/axios"

import type { StatisticsResponse } from "./types"

export const fetchStatistics = async (): Promise<StatisticsResponse> => {
  const response = await api.get<StatisticsResponse>("/statistics/")
  return response.data
}
