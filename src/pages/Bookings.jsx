import React, { useState } from 'react'
import {
  ClipboardList,
  Calendar,
  CheckCircle2,
  Hourglass,
  Ban,
  Search,
  Video,
  Phone,
  Download,
} from 'lucide-react'

export default function Bookings() {
  const [activeTab, setActiveTab] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [sessionFilter, setSessionFilter] = useState('All')

  const [bookings, setBookings] = useState([
    {
      id: '#BK-0033',
      initials: 'TA',
      color: 'bg-[#06312d]',
      clientName: 'Tolu Adeyemi',
      clientEmail: 'tolu.adeyemi@gmail.com',
      therapistName: 'Dr. Aisha Bello',
      specialty: 'Depression',
      date: 'Nov 25, 2026',
      time: '10:00 AM',
      type: 'Video',
      duration: '60 Min',
      amount: '₦15,000',
      status: 'Upcoming',
    },
    {
      id: '#BK-0035',
      initials: 'KL',
      color: 'bg-[#07765A]',
      clientName: 'Kemi Lawal',
      clientEmail: 'kemi.lawal@yahoo.com',
      therapistName: 'Dr. Musa Ade',
      specialty: 'Trauma',
      date: 'Nov 24, 2026',
      time: '2:00 PM',
      type: 'Phone',
      duration: '45 Min',
      amount: '₦15,000',
      status: 'Upcoming',
    },
    {
      id: '#BK-0038',
      initials: 'DE',
      color: 'bg-amber-600',
      clientName: 'Daniel Eze',
      clientEmail: 'daniel.eze@gmail.com',
      therapistName: 'Dr. Sarah Okoro',
      specialty: 'Anxiety',
      date: 'Nov 23, 2026',
      time: '4:30 PM',
      type: 'Video',
      duration: '60 Min',
      amount: '₦15,000',
      status: 'Pending',
    },
    {
      id: '#BK-0041',
      initials: 'AO',
      color: 'bg-rose-600',
      clientName: 'Amaka Obi',
      clientEmail: 'amaka.obi@gmail.com',
      therapistName: 'Dr. Kolade Osei',
      specialty: 'Grief',
      date: 'Nov 20, 2026',
      time: '11:00 AM',
      type: 'Phone',
      duration: '30 Min',
      amount: '₦15,000',
      status: 'Completed',
    },
    {
      id: '#BK-0042',
      initials: 'BI',
      color: 'bg-[#0c3e3b]',
      clientName: 'Bisi Ibrahim',
      clientEmail: 'bisi.ibrahim@gmail.com',
      therapistName: 'Dr. Aisha Bello',
      specialty: 'Depression',
      date: 'Nov 18, 2026',
      time: '9:00 AM',
      type: 'Phone',
      duration: '60 Min',
      amount: '₦15,000',
      status: 'Completed',
    },
    {
      id: '#BK-0043',
      initials: 'CO',
      color: 'bg-gray-700',
      clientName: 'Chidi Okafor',
      clientEmail: 'chidi.okafor@gmail.com',
      therapistName: 'Dr. Lola Taiwo',
      specialty: 'Relationship',
      date: 'Nov 17, 2026',
      time: '3:00 PM',
      type: 'Video',
      duration: '45 Min',
      amount: '₦15,000',
      status: 'Canceled',
    },
  ])

  const handleStatusChange = (id, newStatus) => {
    setBookings(
      bookings.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
    )
  }

  const filteredBookings = bookings.filter((b) => {
    const matchesTab = activeTab === 'All' || b.status === activeTab
    const matchesType = sessionFilter === 'All' || b.type === sessionFilter
    const matchesSearch =
      b.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.therapistName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.id.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesTab && matchesType && matchesSearch
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#06312d]">
            Bookings
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Track and manage all therapy session bookings across the platform.
          </p>
        </div>

        <button
          type="button"
          onClick={() => alert('Bookings CSV exported!')}
          className="inline-flex items-center gap-2 bg-[#F5EBDD] border border-[#E6D8C3] hover:bg-[#ebd9c3] text-[#06312d] text-xs font-semibold px-4 py-2.5 rounded-full shadow-2xs transition cursor-pointer w-fit"
        >
          <Download className="w-4 h-4" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* 5 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-2xl border border-[#E6D8C3] p-5 flex items-center gap-3.5 shadow-2xs">
          <div className="w-10 h-10 rounded-full bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white flex items-center justify-center shrink-0">
            <ClipboardList className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-[#06312d]">1,240</p>
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-600">
              TOTAL BOOKINGS
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E6D8C3] p-5 flex items-center gap-3.5 shadow-2xs">
          <div className="w-10 h-10 rounded-full bg-[#F5EBDD] text-[#06312d] flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-[#06312d]">38</p>
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-600">
              UPCOMING
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E6D8C3] p-5 flex items-center gap-3.5 shadow-2xs">
          <div className="w-10 h-10 rounded-full bg-[#E8F5EE] text-[#07765A] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-[#06312d]">1,104</p>
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-600">
              COMPLETED
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E6D8C3] p-5 flex items-center gap-3.5 shadow-2xs">
          <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
            <Hourglass className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-[#06312d]">24</p>
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-600">
              PENDING
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E6D8C3] p-5 flex items-center gap-3.5 shadow-2xs">
          <div className="w-10 h-10 rounded-full bg-rose-50 text-rose-700 flex items-center justify-center shrink-0">
            <Ban className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-[#06312d]">74</p>
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-600">
              CANCELED
            </p>
          </div>
        </div>
      </div>

      {/* Search & Session Type Filter */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-gray-600 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search client, therapist, booking ID..."
            className="w-full bg-[#F5EBDD] border border-[#E6D8C3] rounded-full pl-11 pr-4 py-2.5 text-sm text-[#06312d] placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#07765A]"
          />
        </div>

        <select
          value={sessionFilter}
          onChange={(e) => setSessionFilter(e.target.value)}
          className="bg-[#F5EBDD] border border-[#E6D8C3] rounded-full px-5 py-2.5 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
        >
          <option value="All">All Session Types</option>
          <option value="Video">Video</option>
          <option value="Phone">Phone</option>
        </select>
      </div>

      {/* Status Filter Pills */}
      <div className="bg-white border border-[#E6D8C3] rounded-full p-1.5 inline-flex flex-wrap items-center gap-1 shadow-2xs">
        {['All', 'Upcoming', 'Completed', 'Pending', 'Canceled'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
              activeTab === tab
                ? 'bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white'
                : 'text-gray-600 hover:text-[#06312d]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-2xl border border-[#E6D8C3] p-6 shadow-2xs">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-bold text-[#06312d]">All Bookings</h2>
          <span className="text-xs text-gray-600">
            Showing {filteredBookings.length} bookings
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#F5EBDD] text-[#06312d]">
              <tr className="border-b border-[#E6D8C3] text-[11px] font-bold uppercase tracking-wider text-[#06312d]">
                <th className="py-3 pr-4">BOOKING ID</th>
                <th className="py-3 px-4">CLIENT</th>
                <th className="py-3 px-4">THERAPIST</th>
                <th className="py-3 px-4">DATE &amp; TIME</th>
                <th className="py-3 px-4">SESSION TYPE</th>
                <th className="py-3 px-4">AMOUNT</th>
                <th className="py-3 pl-4">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6D8C3]/60 text-sm">
              {filteredBookings.map((b) => (
                <tr key={b.id} className="hover:bg-[#FFF9F0] transition">
                  <td className="py-3.5 pr-4 font-semibold text-[#07765A] text-xs">
                    {b.id}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-8 h-8 rounded-lg ${b.color} text-white text-xs font-bold flex items-center justify-center shrink-0`}
                      >
                        {b.initials}
                      </span>
                      <div>
                        <p className="font-semibold text-[#06312d]">{b.clientName}</p>
                        <p className="text-xs text-gray-600">{b.clientEmail}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-[#06312d]">{b.therapistName}</p>
                    <p className="text-xs text-gray-600">{b.specialty}</p>
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="font-medium text-gray-700">{b.date}</p>
                    <p className="text-xs text-gray-600">{b.time}</p>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1.5 bg-[#FFF9F0] border border-[#E6D8C3] rounded-full px-3 py-1 text-xs font-medium text-[#06312d]">
                      {b.type === 'Video' ? (
                        <Video className="w-3.5 h-3.5 text-[#07765A]" />
                      ) : (
                        <Phone className="w-3.5 h-3.5 text-[#07765A]" />
                      )}
                      {b.type}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-[#06312d]">{b.amount}</td>
                  <td className="py-3.5 pl-4">
                    <select
                      value={b.status}
                      onChange={(e) => handleStatusChange(b.id, e.target.value)}
                      className="border border-[#E6D8C3] rounded-full px-3 py-1 text-xs font-semibold text-[#06312d] bg-[#F5EBDD] focus:outline-none focus:ring-2 focus:ring-[#07765A] cursor-pointer"
                    >
                      <option value="Upcoming">Upcoming</option>
                      <option value="Completed">Completed</option>
                      <option value="Pending">Pending</option>
                      <option value="Canceled">Canceled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
