import { useQuery } from "@tanstack/react-query"

import { QUERY_KEYS } from "@/constants"

import { fetchInternshipStatistics } from "../api"
import type { InternshipStatisticsResponse } from "../types"

export const useInternshipStatistics = () => {
  const query = useQuery<InternshipStatisticsResponse, Error>({
    queryKey: [QUERY_KEYS.INTERNSHIP_STATISTICS],
    queryFn: fetchInternshipStatistics,
  })
  return query
}
