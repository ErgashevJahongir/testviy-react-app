import { EmptyView } from "@/components/empty-view"
import { ErrorView } from "@/components/error-view"
import { PageHeader } from "@/components/page-header"
import { StatCard } from "@/components/stat-card"
import { Skeleton } from "@/components/ui/skeleton"

import { useInternshipStatistics } from "./hooks/useInternshipStatistics"

export function InternshipStatisticsPage() {
  const { data, isLoading, error, refetch } = useInternshipStatistics()

  if (isLoading) {
    return (
      <div className="container mx-auto p-8">
        <PageHeader title="Stajirofka arizalari statistikasi" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return <ErrorView message={error.message} onRetry={() => refetch()} />
  }

  if (!data) {
    return <EmptyView />
  }

  return (
    <div className="container mx-auto p-8">
      <PageHeader title="Stajirofka arizalari statistikasi" />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Jami arizalar" value={data.count} />
        <StatCard title="Jarayonda" value={data.in_process} />
        <StatCard title="Rad etilgan" value={data.rejected} />
        <StatCard title="Tanlovlar soni" value={data.contest_count} />
        <StatCard title="Meg 2" value={data.meg2} />
        <StatCard title="Meg 1" value={data.meg1} />
        <StatCard title="Yakunlangan" value={data.completed} />
      </div>
    </div>
  )
}
