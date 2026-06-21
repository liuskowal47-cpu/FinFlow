"use client"

import React from "react"

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="animate-in fade-in zoom-in-[0.98] slide-in-from-bottom-4 duration-700 ease-out">
      {children}
    </div>
  )
}