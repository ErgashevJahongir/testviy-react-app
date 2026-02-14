import { Menu, X } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { ROUTES } from "@/constants"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)
  const closeMenu = () => setIsMenuOpen(false)

  const navLinks = [
    { to: ROUTES.HOME, label: "Bosh sahifa" },
    { to: ROUTES.STATISTICS_ORG_CLASS, label: "Tashkilot klasslari" },
    { to: ROUTES.STATISTICS_INTERNSHIP, label: "Stajirofka" },
  ]

  return (
    <header className="bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-8">
        <Link to={ROUTES.HOME} className="flex items-center space-x-2" onClick={closeMenu}>
          <span className="text-xl font-bold">Statistika</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center space-x-6 md:flex">
          {navLinks.map((link) => (
            <Button key={link.to} variant="ghost" asChild>
              <Link to={link.to}>{link.label}</Link>
            </Button>
          ))}
        </nav>

        {/* Mobile Menu Toggle */}
        <Button variant="ghost" className="md:hidden" onClick={toggleMenu} aria-label="Toggle menu">
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {/* Mobile Navigation Overlay */}
      {isMenuOpen && (
        <div className="flex flex-col p-8 pt-0 md:hidden">
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Button
                key={link.to}
                variant="ghost"
                className="justify-start text-lg"
                asChild
                onClick={closeMenu}
              >
                <Link to={link.to}>{link.label}</Link>
              </Button>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
