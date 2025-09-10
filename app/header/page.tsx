"use client"
import { Button } from '@/components/ui/button'
import { Shield } from 'lucide-react'
import Link from 'next/link'  
import React from 'react'

export const Header = () => {
  return (
    <header className="border-b bg-background/95 backdrop-blur-sm sticky top-0 z-50">
    <div className="container mx-auto px-4 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
            <Shield className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold">SecureLife</span>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            About
          </Link>
          <Link
            href="/claims"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            Claims
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            Contact
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm">
            Login
          </Button>
          <Button size="sm" className="bg-primary hover:bg-primary/90">
            Get Quote
          </Button>
        </div>
      </div>
    </div>
  </header>
  )
}
