import { reestrApi } from "@/lib/axios"

import type { OrgClassStatistic } from "./types"

export const fetchOrgClassStatistics = async (): Promise<OrgClassStatistic[]> => {
  const { data } = await reestrApi.get<OrgClassStatistic[]>("/statistics/by/org-class")
  return data
}
