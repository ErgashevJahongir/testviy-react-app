import { AlertCircle, Home, RotateCcw } from "lucide-react"
import { Link } from "react-router-dom"

import { ROUTES } from "@/constants"

import { Button } from "./ui/button"

interface ErrorViewProps {
  message?: string
  onRetry?: () => void
}

export function ErrorView({ message = "Xatolik yuz berdi", onRetry }: ErrorViewProps) {
  return (
    <div className="flex min-h-[90vh] w-full flex-col items-center justify-center space-y-4 text-center">
      <div className="bg-destructive/10 rounded-full p-4">
        <AlertCircle className="text-destructive h-10 w-10" />
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-semibold">Xatolik!</h3>
        <p className="text-muted-foreground max-w-[400px] text-sm">{message}</p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4">
        {onRetry && (
          <Button onClick={onRetry} variant="outline" className="gap-2">
            <RotateCcw className="h-4 w-4" />
            Qayta urinish
          </Button>
        )}
        <Button asChild variant="default" className="gap-2">
          <Link to={ROUTES.HOME}>
            <Home className="h-4 w-4" />
            Bosh sahifaga qaytish
          </Link>
        </Button>
      </div>
    </div>
  )
}
