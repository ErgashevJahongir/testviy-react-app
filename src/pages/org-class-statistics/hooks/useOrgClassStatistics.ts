import { useQuery } from "@tanstack/react-query"
import { useEffect } from "react"
import { toast } from "sonner"

import { QUERY_KEYS } from "@/constants"

import { fetchOrgClassStatistics } from "../api"
import type { OrgClassStatistic } from "../types"

export const useOrgClassStatistics = () => {
  const query = useQuery<OrgClassStatistic[], Error>({
    queryKey: [QUERY_KEYS.ORG_CLASS_STATISTICS],
    queryFn: fetchOrgClassStatistics,
  })

  useEffect(() => {
    if (query.error) {
      toast.error(query.error.message || "Xatolik yuz berdi")
    }
  }, [query.error])

  return query
}
