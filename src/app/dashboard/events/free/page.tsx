'use client'
import React, { useState } from 'react'

interface FreeEventData {
  id: number
  venue: string
  eventName: string
  location: string
  date: string
  status: 'live' | 'ended'
}

const Page = () => {
  // Sample free events data
  const freeEvents: FreeEventData[] = [
    {
      id: 1,
      venue: "Community Center",
      eventName: "Tech Meetup",
      location: "Downtown Plaza, New York",
      date: "2024-02-15",
      status: "ended"
    },
    {
      id: 2,
      venue: "Public Library",
      eventName: "Book Reading Session",
      location: "Central Library, San Francisco",
      date: "2024-02-18",
      status: "ended"
    },
    {
      id: 3,
      venue: "City Park",
      eventName: "Yoga in the Park",
      location: "Golden Gate Park, San Francisco",
      date: "2024-12-20",
      status: "live"
    },
    {
      id: 4,
      venue: "University Hall",
      eventName: "Career Workshop",
      location: "Stanford University, Palo Alto",
      date: "2024-12-22",
      status: "live"
    },
    {
      id: 5,
      venue: "Art Gallery",
      eventName: "Photography Exhibition",
      location: "Modern Art Gallery, Los Angeles",
      date: "2024-12-25",
      status: "live"
    }
  ]

  const [filter, setFilter] = useState<'all' | 'live' | 'ended'>('all')

  const filteredEvents = freeEvents.filter(event => {
    if (filter === 'all') return true
    return event.status === filter
  })

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Free Events</h1>
        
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
            All Events ({freeEvents.length})
          </button>
          <button
            onClick={() => setFilter('live')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'live' 
                ? 'bg-red-500 text-white' 
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Live Events ({freeEvents.filter(e => e.status === 'live').length})
          </button>
          <button
            onClick={() => setFilter('ended')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'ended' 
                ? 'bg-red-500 text-white' 
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Ended Events ({freeEvents.filter(e => e.status === 'ended').length})
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 bg-red-100 border-b border-red-200">
            <h2 className="text-xl font-semibold text-red-800">
              {filter === 'all' ? 'All Free Events' : 
               filter === 'live' ? 'Live Free Events' : 'Ended Free Events'}: {filteredEvents.length}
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
