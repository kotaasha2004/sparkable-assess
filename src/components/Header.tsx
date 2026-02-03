import { Link } from '@tanstack/react-router'
import { Sparkles, Menu } from 'lucide-react'
import { Button } from './ui/button'

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center space-x-2">
          <Link to="/" className="flex items-center space-x-2">
            <div className="rounded-lg bg-primary p-1.5">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight hidden sm:inline-block">Solidroad</span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-sm font-medium hover:text-primary transition-colors [&.active]:text-primary">
            Features
          </Link>
          <Link to="/" className="text-sm font-medium hover:text-primary transition-colors">
            Pricing
          </Link>
          <Link to="/" className="text-sm font-medium hover:text-primary transition-colors">
            Resources
          </Link>
          <Link to="/" className="text-sm font-medium hover:text-primary transition-colors">
            Enterprise
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          <Link to="/" className="text-sm font-medium hover:text-primary transition-colors hidden sm:inline-block">
            Log in
          </Link>
          <Button size="sm" className="hidden sm:inline-flex">
            Get Started
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </header>
  )
}
