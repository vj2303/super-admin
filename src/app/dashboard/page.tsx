'use client'
import React from 'react'
import { PieChart } from '@mui/x-charts/PieChart'
import { BarChart } from '@mui/x-charts/BarChart'
import { LineChart } from '@mui/x-charts/LineChart'

const page = () => {
  // Sample data from all pages
  const signupData = [
    { id: 1, email: "john.doe@email.com", name: "John Doe", phoneNumber: "+1 (555) 123-4567", gender: "Male", signupDate: "2024-01-15" },
    { id: 2, email: "jane.smith@email.com", name: "Jane Smith", phoneNumber: "+1 (555) 987-6543", gender: "Female", signupDate: "2024-01-16" },
    { id: 3, email: "alex.johnson@email.com", name: "Alex Johnson", phoneNumber: "+1 (555) 456-7890", gender: "Non-binary", signupDate: "2024-01-17" },
    { id: 4, email: "sarah.wilson@email.com", name: "Sarah Wilson", phoneNumber: "+1 (555) 234-5678", gender: "Female", signupDate: "2024-01-18" },
    { id: 5, email: "mike.brown@email.com", name: "Mike Brown", phoneNumber: "+1 (555) 345-6789", gender: "Male", signupDate: "2024-01-19" }
  ]

  const freeEvents = [
    { id: 1, venue: "Community Center", eventName: "Tech Meetup", location: "Downtown Plaza, New York", date: "2024-02-15", status: "ended" },
    { id: 2, venue: "Public Library", eventName: "Book Reading Session", location: "Central Library, San Francisco", date: "2024-02-18", status: "ended" },
    { id: 3, venue: "City Park", eventName: "Yoga in the Park", location: "Golden Gate Park, San Francisco", date: "2024-12-20", status: "live" },
    { id: 4, venue: "University Hall", eventName: "Career Workshop", location: "Stanford University, Palo Alto", date: "2024-12-22", status: "live" },
    { id: 5, venue: "Art Gallery", eventName: "Photography Exhibition", location: "Modern Art Gallery, Los Angeles", date: "2024-12-25", status: "live" }
  ]

  const paidEvents = [
    { id: 1, venue: "Convention Center", eventName: "Tech Conference 2024", location: "Silicon Valley Convention Center, San Jose", date: "2024-03-10", price: 299, status: "ended" },
    { id: 2, venue: "Grand Hotel", eventName: "Business Summit", location: "Grand Hotel Ballroom, New York", date: "2024-03-15", price: 450, status: "ended" },
    { id: 3, venue: "Music Hall", eventName: "Jazz Concert", location: "Lincoln Center, New York", date: "2024-12-20", price: 85, status: "live" },
    { id: 4, venue: "Sports Arena", eventName: "Basketball Championship", location: "Madison Square Garden, New York", date: "2024-12-25", price: 150, status: "live" },
    { id: 5, venue: "Theater", eventName: "Broadway Show", location: "Times Square Theater, New York", date: "2024-12-30", price: 120, status: "live" },
    { id: 6, venue: "Resort", eventName: "Wellness Retreat", location: "Mountain View Resort, Colorado", date: "2025-01-05", price: 750, status: "live" }
  ]

  const inviteData = [
    { id: 1, eventName: "Tech Meetup", eventType: "free", recipientEmail: "alice@email.com", recipientName: "Alice Cooper", inviteStatus: "accepted", sentDate: "2024-02-10", venue: "Community Center" },
    { id: 2, eventName: "Tech Conference 2024", eventType: "paid", recipientEmail: "bob@email.com", recipientName: "Bob Johnson", inviteStatus: "sent", sentDate: "2024-02-12", venue: "Convention Center" },
    { id: 3, eventName: "Yoga in the Park", eventType: "free", recipientEmail: "carol@email.com", recipientName: "Carol Davis", inviteStatus: "opened", sentDate: "2024-02-14", venue: "City Park" },
    { id: 4, eventName: "Business Summit", eventType: "paid", recipientEmail: "david@email.com", recipientName: "David Wilson", inviteStatus: "accepted", sentDate: "2024-02-15", venue: "Grand Hotel" },
    { id: 5, eventName: "Tech Meetup", eventType: "free", recipientEmail: "eve@email.com", recipientName: "Eve Martinez", inviteStatus: "declined", sentDate: "2024-02-16", venue: "Community Center" },
    { id: 6, eventName: "Jazz Concert", eventType: "paid", recipientEmail: "frank@email.com", recipientName: "Frank Miller", inviteStatus: "accepted", sentDate: "2024-02-18", venue: "Music Hall" }
  ]

  // Chart data calculations
  const genderData = [
    { id: 0, value: signupData.filter(u => u.gender === 'Male').length, label: 'Male' },
    { id: 1, value: signupData.filter(u => u.gender === 'Female').length, label: 'Female' },
    { id: 2, value: signupData.filter(u => u.gender === 'Non-binary').length, label: 'Non-binary' }
  ]

  const eventStatusData = [
    { id: 0, value: [...freeEvents, ...paidEvents].filter(e => e.status === 'live').length, label: 'Live Events' },
    { id: 1, value: [...freeEvents, ...paidEvents].filter(e => e.status === 'ended').length, label: 'Ended Events' }
  ]

  const inviteStatusData = [
    { id: 0, value: inviteData.filter(i => i.inviteStatus === 'sent').length, label: 'Sent' },
    { id: 1, value: inviteData.filter(i => i.inviteStatus === 'opened').length, label: 'Opened' },
    { id: 2, value: inviteData.filter(i => i.inviteStatus === 'accepted').length, label: 'Accepted' },
    { id: 3, value: inviteData.filter(i => i.inviteStatus === 'declined').length, label: 'Declined' }
  ]

  const eventTypeData = [
    'Free Events',
    'Paid Events'
  ]

  const eventTypeCounts = [
    freeEvents.length,
    paidEvents.length
  ]

  const monthlySignups = [
    { month: 'Jan', signups: 5 },
    { month: 'Feb', signups: 8 },
    { month: 'Mar', signups: 12 },
    { month: 'Apr', signups: 7 },
    { month: 'May', signups: 15 },
    { month: 'Jun', signups: 10 }
  ]

  const revenueData = paidEvents.map(event => ({
    event: event.eventName.split(' ').slice(0, 2).join(' '),
    revenue: event.price
  }))

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Dashboard Analytics</h1>
        
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Signups</h3>
            <p className="text-3xl font-bold text-red-500">{signupData.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Events</h3>
            <p className="text-3xl font-bold text-red-500">{freeEvents.length + paidEvents.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Invites</h3>
            <p className="text-3xl font-bold text-red-500">{inviteData.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Revenue</h3>
            <p className="text-3xl font-bold text-red-500">₹{paidEvents.reduce((sum, event) => sum + event.price, 0)}</p>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Gender Distribution Chart */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">User Gender Distribution</h2>
            <PieChart
              series={[
                {
                  data: genderData,
                  highlightScope: { fade: 'global', highlight: 'item' },
                }
              ]}
              height={300}
            />
          </div>

          {/* Event Status Distribution */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Event Status Distribution</h2>
            <PieChart
              series={[
                {
                  data: eventStatusData,
                  highlightScope: { fade: 'global', highlight: 'item' },
                }
              ]}
              height={300}
            />
          </div>

          {/* Free vs Paid Events */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Free vs Paid Events</h2>
            <BarChart
              xAxis={[{ scaleType: 'band', data: eventTypeData }]}
              series={[{ data: eventTypeCounts, color: '#ef4444' }]}
              height={300}
            />
          </div>

          {/* Invite Status Distribution */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Invite Status Distribution</h2>
            <PieChart
              series={[
                {
                  data: inviteStatusData,
                  highlightScope: { fade: 'global', highlight: 'item' },
                }
              ]}
              height={300}
            />
          </div>

          {/* Monthly Signups Trend */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Monthly Signups Trend</h2>
            <LineChart
              xAxis={[{ scaleType: 'point', data: monthlySignups.map(m => m.month) }]}
              series={[
                {
                  data: monthlySignups.map(m => m.signups),
                  color: '#ef4444',
                  curve: 'linear'
                }
              ]}
              height={300}
            />
          </div>

          {/* Revenue by Event */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Revenue by Paid Events</h2>
            <BarChart
              xAxis={[{ scaleType: 'band', data: revenueData.map(r => r.event) }]}
              series={[{ data: revenueData.map(r => r.revenue), color: '#ef4444' }]}
              height={300}
            />
          </div>
        </div>

        {/* Summary Section */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Insights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-red-50 rounded-lg p-4">
              <h3 className="font-semibold text-red-900">Most Popular Gender</h3>
              <p className="text-red-700">
                {genderData.reduce((max, current) => max.value > current.value ? max : current).label}
              </p>
            </div>
            <div className="bg-red-50 rounded-lg p-4">
              <h3 className="font-semibold text-red-900">Live Events</h3>
              <p className="text-red-700">
                {[...freeEvents, ...paidEvents].filter(e => e.status === 'live').length} currently active
              </p>
            </div>
            <div className="bg-red-50 rounded-lg p-4">
              <h3 className="font-semibold text-red-900">Invite Acceptance Rate</h3>
              <p className="text-red-700">
                {Math.round((inviteData.filter(i => i.inviteStatus === 'accepted').length / inviteData.length) * 100)}%
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default page
