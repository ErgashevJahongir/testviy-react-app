import { DataTable } from "@/components/data-table"
import { EmptyView } from "@/components/empty-view"
import { ErrorView } from "@/components/error-view"
import { PageHeader } from "@/components/page-header"
import { StatCard } from "@/components/stat-card"
import { Skeleton } from "@/components/ui/skeleton"

import { useStatistics } from "./hooks/useStatistics"
import type { RegionStats, StatisticsResponse } from "./types"

export function HomePage() {
  const { data, isLoading, error, refetch } = useStatistics()

  if (isLoading) {
    return (
      <div className="container mx-auto space-y-8 p-8">
        <Skeleton className="h-12 w-64" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <Skeleton className="h-8 w-48" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-48" />
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return <ErrorView message={error.message} onRetry={() => refetch()} />
  }

  if (!data || (data.regions?.length === 0 && data.overall.users_count === 0)) {
    return <EmptyView />
  }

  const { overall, regions } = data as StatisticsResponse

  return (
    <div className="container mx-auto p-8">
      <PageHeader title="Statistika paneli" />

      <section>
        <h2 className="mb-4 text-xl font-semibold">Umumiy ko'rinish</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Jami foydalanuvchilar" value={overall.users_count} />
          <StatCard
            title="Erkaklar"
            value={overall.male_count}
            subtext={`${((overall.male_count / overall.users_count) * 100).toFixed(1)}%`}
          />
          <StatCard
            title="Ayollar"
            value={overall.female_count}
            subtext={`${((overall.female_count / overall.users_count) * 100).toFixed(1)}%`}
          />
          <StatCard title="PhD va DSc" value={overall.scientific_degree_count} />

          <StatCard title="40 yoshdan kichiklar" value={overall.less40_count} />
          <StatCard title="Ilmiy darajali" value={overall.academic_degree_users_count} />
          <StatCard title="Ilmiy unvonli" value={overall.academic_title_users_count} />
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">Hududlar bo'yicha taqsimot</h2>
        <DataTable<RegionStats>
          data={regions}
          getRowId={(region) => region.code}
          columns={[
            {
              header: "Hudud nomi",
              accessorKey: (region: RegionStats) => region.name.uz,
              className: "font-medium",
            },
            {
              header: "Foydalanuvchilar",
              accessorKey: "users_count",
            },
            {
              header: "Erkak / Ayol",
              accessorKey: (region: RegionStats) => `${region.male_count} / ${region.female_count}`,
            },
            {
              header: "Ilmiy darajalar",
              accessorKey: "scientific_degree_count",
            },
          ]}
        />
      </section>
    </div>
  )
}
