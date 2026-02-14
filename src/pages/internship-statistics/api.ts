import { internshipApi } from "@/lib/axios"

import type { InternshipStatisticsResponse } from "./types"

export const fetchInternshipStatistics = async (): Promise<InternshipStatisticsResponse> => {
  const { data } = await internshipApi.get<InternshipStatisticsResponse>("/stats/application")
  return data
}
