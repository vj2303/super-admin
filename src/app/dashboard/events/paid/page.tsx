
'use client'
import React, { useState } from 'react'

interface PaidEventData {
  id: number
  venue: string
  eventName: string
  location: string
  date: string
  price: number
  status: 'live' | 'ended'
}

const Page = () => {
  // Sample paid events data
  const paidEvents: PaidEventData[] = [
    {
      id: 1,
      venue: "Convention Center",
      eventName: "Tech Conference 2024",
      location: "Silicon Valley Convention Center, San Jose",
      date: "2024-03-10",
      price: 299,
      status: "ended"
    },
    {
      id: 2,
      venue: "Grand Hotel",
      eventName: "Business Summit",
      location: "Grand Hotel Ballroom, New York",
      date: "2024-03-15",
      price: 450,
      status: "ended"
    },
    {
      id: 3,
      venue: "Music Hall",
      eventName: "Jazz Concert",
      location: "Lincoln Center, New York",
      date: "2024-12-20",
      price: 85,
      status: "live"
    },
    {
      id: 4,
      venue: "Sports Arena",
      eventName: "Basketball Championship",
      location: "Madison Square Garden, New York",
      date: "2024-12-25",
      price: 150,
      status: "live"
    },
    {
      id: 5,
      venue: "Theater",
      eventName: "Broadway Show",
      location: "Times Square Theater, New York",
      date: "2024-12-30",
      price: 120,
      status: "live"
    },
    {
      id: 6,
      venue: "Resort",
      eventName: "Wellness Retreat",
      location: "Mountain View Resort, Colorado",
      date: "2025-01-05",
      price: 750,
      status: "live"
    }
  ]

  const [filter, setFilter] = useState<'all' | 'live' | 'ended'>('all')

  const filteredEvents = paidEvents.filter(event => {
    if (filter === 'all') return true
    return event.status === filter
  })

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Paid Events</h1>
        
        {/* Filter Buttons */}
        <div className="mb-6 flex gap-4">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'all' 
                ? 'bg-red-500 text-white' 
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            All Events ({paidEvents.length})
          </button>
          <button
            onClick={() => setFilter('live')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'live' 
                ? 'bg-red-500 text-white' 
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Live Events ({paidEvents.filter(e => e.status === 'live').length})
          </button>
          <button
            onClick={() => setFilter('ended')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'ended' 
                ? 'bg-red-500 text-white' 
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Ended Events ({paidEvents.filter(e => e.status === 'ended').length})
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 bg-red-100 border-b border-red-200">
            <h2 className="text-xl font-semibold text-red-800">
              {filter === 'all' ? 'All Paid Events' : 
               filter === 'live' ? 'Live Paid Events' : 'Ended Paid Events'}: {filteredEvents.length}
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    #
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Venue
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Event Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredEvents.map((event, index) => (
                  <tr key={event.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {index + 1}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <span className="font-medium text-red-500">{event.venue}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <span className="font-semibold">{event.eventName}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {event.location}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {new Date(event.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <span className="font-bold text-red-500">₹{event.price}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        event.status === 'live' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {event.status === 'live' ? 'Live' : 'Ended'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Page
