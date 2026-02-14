import { EmptyView } from "@/components/empty-view"
import { ErrorView } from "@/components/error-view"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

import { useOrgClassStatistics } from "./hooks/useOrgClassStatistics"

export function OrgClassStatisticsPage() {
  const { data, isLoading, error, refetch } = useOrgClassStatistics()

  if (isLoading) {
    return (
      <div className="container mx-auto p-8">
        <PageHeader title="Tashkilot klasslari statistikasi" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return <ErrorView message={error.message} onRetry={() => refetch()} />
  }

  if (!data || data?.length === 0) {
    return <EmptyView />
  }
  return (
    <div className="container mx-auto p-8">
      <PageHeader title="Tashkilot klasslari statistikasi" />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {data?.map((stat) => (
          <Card key={stat.org_class}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.label} ({stat.org_class})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.count.toLocaleString()}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
