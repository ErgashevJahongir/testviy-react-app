import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { ROUTES } from "@/constants"

export function Header() {
  return (
    <header className="bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-8">
        <Link to={ROUTES.HOME} className="flex items-center space-x-2">
          <span className="text-xl font-bold">Statistika</span>
        </Link>
        <nav className="flex items-center space-x-6">
          <Button variant="ghost" asChild>
            <Link to={ROUTES.HOME}>Bosh sahifa</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to={ROUTES.STATISTICS_ORG_CLASS}>Tashkilot klasslari</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to={ROUTES.STATISTICS_INTERNSHIP}>Stajirofka</Link>
          </Button>
        </nav>
      </div>
    </header>
  )
}
