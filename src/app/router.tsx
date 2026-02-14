import { lazy } from "react"
import { createBrowserRouter } from "react-router-dom"

import { MainLayout } from "@/components/layout"
import { ROUTES } from "@/constants"

const HomePage = lazy(() => import("@/pages/home").then((m) => ({ default: m.HomePage })))
const OrgClassStatisticsPage = lazy(() =>
  import("@/pages/org-class-statistics").then((m) => ({ default: m.OrgClassStatisticsPage })),
)
const InternshipStatisticsPage = lazy(() =>
  import("@/pages/internship-statistics").then((m) => ({ default: m.InternshipStatisticsPage })),
)

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <MainLayout />,
    children: [
      {
        path: ROUTES.HOME,
        element: <HomePage />,
      },
      {
        path: ROUTES.STATISTICS_ORG_CLASS,
        element: <OrgClassStatisticsPage />,
      },
      {
        path: ROUTES.STATISTICS_INTERNSHIP,
        element: <InternshipStatisticsPage />,
      },
    ],
  },
])
