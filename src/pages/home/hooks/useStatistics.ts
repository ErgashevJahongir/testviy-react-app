import { useQuery } from "@tanstack/react-query"
import { useEffect } from "react"
import { toast } from "sonner"

import { QUERY_KEYS } from "@/constants"

import { fetchStatistics } from "../api"
import type { StatisticsResponse } from "../types"

export const useStatistics = () => {
  const query = useQuery<StatisticsResponse, Error>({
    queryKey: [QUERY_KEYS.STATISTICS],
    queryFn: fetchStatistics,
  })

  useEffect(() => {
    if (query.error) {
      toast.error(query.error.message || "Xatolik yuz berdi")
    }
  }, [query.error])

  return query
}
