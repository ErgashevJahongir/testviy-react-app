import { Suspense } from "react"
import { Outlet } from "react-router-dom"

import { LoadingSpinner } from "@/components/loading-spinner"
import { Toaster } from "@/components/ui/sonner"

import { Header } from "./header"

export function MainLayout() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<LoadingSpinner />}>
          <Outlet />
        </Suspense>
      </main>
      <Toaster position="top-right" richColors />
    </div>
  )
}

export { Header } from "./header"
