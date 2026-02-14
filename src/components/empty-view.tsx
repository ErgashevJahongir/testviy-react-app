import { Database } from "lucide-react"

interface EmptyViewProps {
  message?: string
  description?: string
}

export function EmptyView({
  message = "Ma'lumot topilmadi",
  description = "Ayni vaqtda ko'rsatish uchun hech qanday ma'lumot mavjud emas.",
}: EmptyViewProps) {
  return (
    <div className="flex min-h-[90vh] w-full flex-col items-center justify-center space-y-4 text-center">
      <div className="bg-muted rounded-full p-4">
        <Database className="text-muted-foreground h-10 w-10" />
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-semibold">{message}</h3>
        <p className="text-muted-foreground max-w-[400px] text-sm">{description}</p>
      </div>
    </div>
  )
}
