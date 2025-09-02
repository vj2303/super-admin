import React from 'react'
import SideBar from '@/components/SideBar'

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen text-gray-900">
      <div className="flex min-h-screen">
        <SideBar />
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

export default layout
