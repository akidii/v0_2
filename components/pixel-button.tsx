"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface PixelButtonProps {
  children: React.ReactNode
  variant?: "primary" | "secondary" | "accent"
  className?: string
  onClick?: () => void
}

export function PixelButton({ children, variant = "primary", className = "", onClick }: PixelButtonProps) {
  const variantStyles = {
    primary: "bg-primary hover:bg-primary/90 text-primary-foreground",
    secondary: "bg-secondary hover:bg-secondary/90 text-secondary-foreground",
    accent: "bg-accent hover:bg-accent/90 text-accent-foreground",
  }

  return (
    <Button
      onClick={onClick}
      className={cn("pixel-hover pixel-shadow font-bold border-2 border-border", variantStyles[variant], className)}
    >
      {children}
    </Button>
  )
}
