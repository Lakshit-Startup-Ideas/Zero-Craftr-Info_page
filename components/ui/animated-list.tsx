"use client"

import type { ReactNode } from "react"

interface AnimatedListProps {
  items: ReactNode[]
  className?: string
}

export function AnimatedList({ items, className = "" }: AnimatedListProps) {
  return (
    <div className={className}>
      {items.map((child, index) => (
        <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
          {child}
        </div>
      ))}
    </div>
  )
}
