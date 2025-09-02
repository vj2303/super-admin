'use client'
import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import Link from 'next/link'

type SubItem = { label: string; href: string }
type NavItem = { label: string; href: string; children?: SubItem[] }

const SideBar = () => {
  const [open, setOpen] = useState<Record<string, boolean>>({ Events: false })

  const items: NavItem[] = [
    { label: 'Overview', href: '/dashboard' },
    { label: 'Sign-Ups', href: '/dashboard/sign-up' },
    {
      label: 'Events',
      href: '/dashboard/events',
      children: [
        { label: 'Free', href: '/dashboard/events/free' },
        { label: 'Paid', href: '/dashboard/events/paid' },
      ],
    },
    { label: 'Invites', href: '/dashboard/invites' },
    { label: 'Settings', href: '/dashboard/settings' },
    
  ]

  return (
    <aside className="min-h-screen w-64 bg-white border-r border-red-200 p-4 text-gray-900 sticky top-0">
      <h2 className="text-lg font-semibold mb-4 text-red-800">Menu</h2>
      <nav>
        <ul className="space-y-2">
          {items.map((item) => {
            const hasChildren = !!item.children && item.children.length > 0
            const isOpen = open[item.label]
            return (
              <li key={item.label}>
                <div className="w-full flex items-center justify-between px-3 py-2 rounded-md hover:bg-red-100 transition-colors">
                  <Link href={item.href} className="flex-1 text-left block">
                    {item.label}
                  </Link>
                  {hasChildren && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        setOpen((o) => ({ ...o, [item.label]: !o[item.label] }))
                      }}
                      aria-expanded={!!isOpen}
                      aria-label={`Toggle ${item.label}`}
                      className="p-1 rounded hover:bg-red-200"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : 'rotate-0'}`}
                      />
                    </button>
                  )}
                </div>
                {hasChildren && (
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                  >
                    <ul className="overflow-hidden mt-1 ml-4 space-y-1 text-sm text-red-700">
                      {item.children!.map((sub) => (
                        <li key={sub.label}>
                          <Link
                            href={sub.href}
                            className="block w-full text-left px-3 py-1.5 rounded hover:bg-red-100"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}

export default SideBar
