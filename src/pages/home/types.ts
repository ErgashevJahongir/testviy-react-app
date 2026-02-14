export interface StatisticsResponse {
  overall: OverallStats
  regions: RegionStats[]
}

export interface OverallStats {
  users_count: number
  male_count: number
  female_count: number
  less40_count: number
  more40_male_count: number
  less40_male_count: number
  more40_female_count: number
  less40_female_count: number
  scientific_degree_count: number
  academic_degree_users_count: number
  academic_title_users_count: number
}

export interface RegionStats {
  name: {
    en: string
    ru: string
    uz: string
  }
  code: string
  users_count: number
  male_count: number
  female_count: number
  less40_count: number
  scientific_degree_count: number
  degree_count: number
  title_count: number
}
