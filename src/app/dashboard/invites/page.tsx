'use client'
import React, { useState } from 'react'

interface InviteData {
  id: number
  eventName: string
  eventType: 'free' | 'paid'
  recipientEmail: string
  recipientName: string
  inviteStatus: 'sent' | 'opened' | 'accepted' | 'declined'
  sentDate: string
  venue: string
}

const Page = () => {
  // Sample invite data
  const inviteData: InviteData[] = [
    {
      id: 1,
      eventName: "Tech Meetup",
      eventType: "free",
      recipientEmail: "alice@email.com",
      recipientName: "Alice Cooper",
      inviteStatus: "accepted",
      sentDate: "2024-02-10",
      venue: "Community Center"
    },
    {
      id: 2,
      eventName: "Tech Conference 2024",
      eventType: "paid",
      recipientEmail: "bob@email.com",
      recipientName: "Bob Johnson",
      inviteStatus: "sent",
      sentDate: "2024-02-12",
      venue: "Convention Center"
    },
    {
      id: 3,
      eventName: "Yoga in the Park",
      eventType: "free",
      recipientEmail: "carol@email.com",
      recipientName: "Carol Davis",
      inviteStatus: "opened",
      sentDate: "2024-02-14",
      venue: "City Park"
    },
    {
      id: 4,
      eventName: "Business Summit",
      eventType: "paid",
      recipientEmail: "david@email.com",
      recipientName: "David Wilson",
      inviteStatus: "accepted",
      sentDate: "2024-02-15",
      venue: "Grand Hotel"
    },
    {
      id: 5,
      eventName: "Tech Meetup",
      eventType: "free",
      recipientEmail: "eve@email.com",
      recipientName: "Eve Martinez",
      inviteStatus: "declined",
      sentDate: "2024-02-16",
      venue: "Community Center"
    },
    {
      id: 6,
      eventName: "Jazz Concert",
      eventType: "paid",
      recipientEmail: "frank@email.com",
      recipientName: "Frank Miller",
      inviteStatus: "accepted",
      sentDate: "2024-02-18",
      venue: "Music Hall"
    }
  ]

  const [filter, setFilter] = useState<'all' | 'free' | 'paid'>('all')
  const [statusFilter, setStatusFilter] = useState<'all' | 'sent' | 'opened' | 'accepted' | 'declined'>('all')

  const filteredInvites = inviteData.filter(invite => {
    const typeMatch = filter === 'all' || invite.eventType === filter
    const statusMatch = statusFilter === 'all' || invite.inviteStatus === statusFilter
    return typeMatch && statusMatch
  })

  // Calculate invite statistics
  const totalInvites = inviteData.length
  const invitesByEvent = inviteData.reduce((acc, invite) => {
    acc[invite.eventName] = (acc[invite.eventName] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sent': return 'bg-blue-100 text-blue-800'
      case 'opened': return 'bg-yellow-100 text-yellow-800'
      case 'accepted': return 'bg-green-100 text-green-800'
      case 'declined': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Event Invites</h1>
        
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Invites</h3>
            <p className="text-3xl font-bold text-red-500">{totalInvites}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Accepted Invites</h3>
            <p className="text-3xl font-bold text-red-500">
              {inviteData.filter(i => i.inviteStatus === 'accepted').length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Pending Invites</h3>
            <p className="text-3xl font-bold text-red-500">
              {inviteData.filter(i => ['sent', 'opened'].includes(i.inviteStatus)).length}
            </p>
          </div>
        </div>

        {/* Per-Event Invite Summary */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Invites Per Event</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(invitesByEvent).map(([eventName, count]) => (
              <div key={eventName} className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900">{eventName}</h4>
                <p className="text-2xl font-bold text-red-500">{count} invites</p>
              </div>
            ))}
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="mb-6">
          <div className="flex gap-4 mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Filter by Event Type:</h3>
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'all' 
                  ? 'bg-red-500 text-white' 
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              All Events ({inviteData.length})
            </button>
            <button
              onClick={() => setFilter('free')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'free' 
                  ? 'bg-red-500 text-white' 
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              Free Events ({inviteData.filter(i => i.eventType === 'free').length})
            </button>
            <button
              onClick={() => setFilter('paid')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'paid' 
                  ? 'bg-red-500 text-white' 
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              Paid Events ({inviteData.filter(i => i.eventType === 'paid').length})
            </button>
          </div>

          <div className="flex gap-4">
            <h3 className="text-lg font-semibold text-gray-900">Filter by Status:</h3>
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                statusFilter === 'all' 
                  ? 'bg-red-500 text-white' 
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              All Status
            </button>
            <button
              onClick={() => setStatusFilter('sent')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                statusFilter === 'sent' 
                  ? 'bg-red-500 text-white' 
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              Sent ({inviteData.filter(i => i.inviteStatus === 'sent').length})
            </button>
            <button
              onClick={() => setStatusFilter('accepted')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                statusFilter === 'accepted' 
                  ? 'bg-red-500 text-white' 
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              Accepted ({inviteData.filter(i => i.inviteStatus === 'accepted').length})
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 bg-red-100 border-b border-red-200">
            <h2 className="text-xl font-semibold text-red-800">
              Event Invites: {filteredInvites.length}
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
                    Event Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Event Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Venue
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Recipient Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Recipient Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sent Date
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredInvites.map((invite, index) => (
                  <tr key={invite.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {index + 1}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <span className="font-semibold text-red-500">{invite.eventName}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        invite.eventType === 'free' ? 'bg-red-100 text-red-800' : 'bg-red-200 text-red-900'
                      }`}>
                        {invite.eventType === 'free' ? 'Free' : 'Paid'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {invite.venue}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <span className="font-medium">{invite.recipientName}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {invite.recipientEmail}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(invite.inviteStatus)}`}>
                        {invite.inviteStatus.charAt(0).toUpperCase() + invite.inviteStatus.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {new Date(invite.sentDate).toLocaleDateString()}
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
