import React, { useState } from 'react'
import {
  Search,
  Download,
  Video,
  Phone,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

const clientsData = [
  {
    id: 1,
    initials: 'TA',
    color: 'bg-[#06312d]',
    name: 'Tolu Adeyemi',
    email: 'tolu.adeyemi@gmail.com',
    whatsapp: '+234 803 456 7890',
    sessionsCount: 6,
    totalSpent: '₦90,000',
    preferredTherapist: 'Dr. Aisha Bello',
    lastBookingDate: 'Nov 23, 2026',
    lastSessionType: 'Video',
    lastSessionDuration: '50 Min',
  },
  {
    id: 2,
    initials: 'KL',
    color: 'bg-[#07765A]',
    name: 'Kemi Lawal',
    email: 'kemi.lawal@yahoo.com',
    whatsapp: '+234 805 111 2233',
    sessionsCount: 4,
    totalSpent: '₦60,000',
    preferredTherapist: 'Dr. Sarah Okoro',
    lastBookingDate: 'Nov 22, 2026',
    lastSessionType: 'Phone',
    lastSessionDuration: '45 Min',
  },
  {
    id: 3,
    initials: 'DE',
    color: 'bg-amber-600',
    name: 'Daniel Eze',
    email: 'daniel.eze@gmail.com',
    whatsapp: '+234 812 987 6543',
    sessionsCount: 3,
    totalSpent: '₦45,000',
    preferredTherapist: 'Dr. Musa Ade',
    lastBookingDate: 'Nov 21, 2026',
    lastSessionType: 'Video',
    lastSessionDuration: '50 Min',
  },
  {
    id: 4,
    initials: 'AO',
    color: 'bg-rose-600',
    name: 'Amaka Obi',
    email: 'amaka.obi@gmail.com',
    whatsapp: '+234 706 334 5566',
    sessionsCount: 1,
    totalSpent: '₦15,000',
    preferredTherapist: 'Dr. Kolade Osei',
    lastBookingDate: 'Nov 19, 2026',
    lastSessionType: 'Phone',
    lastSessionDuration: '45 Min',
  },
  {
    id: 5,
    initials: 'BI',
    color: 'bg-[#0c3e3b]',
    name: 'Bisi Ibrahim',
    email: 'bisi.ibrahim@gmail.com',
    whatsapp: '+234 809 778 8899',
    sessionsCount: 5,
    totalSpent: '₦75,000',
    preferredTherapist: 'Dr. Adebayo Funke',
    lastBookingDate: 'Nov 17, 2026',
    lastSessionType: 'Video',
    lastSessionDuration: '50 Min',
  },
  {
    id: 6,
    initials: 'CN',
    color: 'bg-gray-700',
    name: 'Chinedu Nwosu',
    email: 'chinedu.nwosu@gmail.com',
    whatsapp: '+234 814 223 4455',
    sessionsCount: 2,
    totalSpent: '₦30,000',
    preferredTherapist: 'Dr. Funke Nwosu',
    lastBookingDate: 'Nov 15, 2026',
    lastSessionType: 'Phone',
    lastSessionDuration: '45 Min',
  },
  {
    id: 7,
    initials: 'ZA',
    color: 'bg-[#07765A]',
    name: 'Zainab Abubakar',
    email: 'zainab.abubakar@gmail.com',
    whatsapp: '+234 802 667 8899',
    sessionsCount: 1,
    totalSpent: '₦15,000',
    preferredTherapist: 'Dr. Aisha Bello',
    lastBookingDate: 'Nov 12, 2026',
    lastSessionType: 'Video',
    lastSessionDuration: '50 Min',
  },
  {
    id: 8,
    initials: 'SO',
    color: 'bg-[#06312d]',
    name: 'Segun Ogunleye',
    email: 'segun.ogunleye@yahoo.com',
    whatsapp: '+234 703 998 1122',
    sessionsCount: 3,
    totalSpent: '₦45,000',
    preferredTherapist: 'Dr. Sarah Okoro',
    lastBookingDate: 'Nov 10, 2026',
    lastSessionType: 'Phone',
    lastSessionDuration: '45 Min',
  },
]

export default function Clients() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState('All')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  const filteredClients = clientsData.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.preferredTherapist.toLowerCase().includes(searchQuery.toLowerCase())

    if (filterType === 'Repeat') return matchesSearch && c.sessionsCount > 1
    if (filterType === 'First-Time') return matchesSearch && c.sessionsCount === 1
    return matchesSearch
  })

  const totalPages = Math.max(1, Math.ceil(filteredClients.length / itemsPerPage))
  const safeCurrentPage = Math.min(currentPage, totalPages)
  const startIndex = (safeCurrentPage - 1) * itemsPerPage
  const paginatedClients = filteredClients.slice(
    startIndex,
    startIndex + itemsPerPage
  )

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value)
    setCurrentPage(1)
  }

  const handleFilterChange = (type) => {
    setFilterType(type)
    setCurrentPage(1)
  }

  // Generate compact page numbers with ellipsis when many pages exist
  const getPageNumbers = () => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    }
    if (safeCurrentPage <= 3) {
      return [1, 2, 3, '...', totalPages]
    }
    if (safeCurrentPage >= totalPages - 2) {
      return [1, '...', totalPages - 2, totalPages - 1, totalPages]
    }
    return [1, '...', safeCurrentPage, '...', totalPages]
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#06312d]">
            Clients
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Unique clients identified from completed and upcoming session bookings.
          </p>
        </div>

        <button
          type="button"
          onClick={() => alert('Clients CSV exported!')}
          className="inline-flex items-center gap-2 bg-[#F5EBDD] border border-[#E6D8C3] hover:bg-[#ebd9c3] text-[#06312d] text-xs font-semibold px-4 py-2.5 rounded-full shadow-2xs transition cursor-pointer w-fit"
        >
          <Download className="w-4 h-4" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* 3 Top Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 bg-white rounded-2xl border border-[#E6D8C3] overflow-hidden shadow-2xs">
        {/* Card 1: Designer Gradient + Overlapping Dark Green Circles */}
        <div className="relative overflow-hidden bg-white text-[#06312d] border-b md:border-b-0 md:border-r border-[#E6D8C3] p-6 flex flex-col justify-between min-h-[132px]">
          {/* Overlapping Dark Green Decorative Circles on Right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -right-12 w-48 h-48 rounded-full bg-[#FFF9F0]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 -right-4 w-44 h-44 rounded-full bg-[#F5EBDD]/70"
          />

          <div className="relative z-10 flex items-start justify-between">
            <div>
              <p className="text-3xl font-bold tracking-tight text-[#06312d]">418</p>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-600 mt-2">
                UNIQUE CLIENTS
              </p>
            </div>

            <span className="bg-[#E8F5EE] text-[#07765A] text-xs font-semibold px-3 py-1 rounded-full">
              &uarr; 14%
            </span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="p-6 border-b md:border-b-0 md:border-r border-[#E6D8C3] flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-3xl font-bold text-[#06312d]">&#8358;18.4M</p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-600 mt-2">
                TOTAL RECEIVED
              </p>
            </div>
            <span className="bg-[#E8F5EE] text-[#07765A] text-xs font-semibold px-2.5 py-1 rounded-full">
              &uarr; 14%
            </span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="p-6 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-3xl font-bold text-[#06312d]">214</p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-600 mt-2">
                REPEAT CLIENTS
              </p>
            </div>
            <span className="bg-[#E8F5EE] text-[#07765A] text-xs font-semibold px-2.5 py-1 rounded-full">
              51%
            </span>
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-gray-600 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search client name, email, or therapist..."
            className="w-full bg-[#F5EBDD] border border-[#E6D8C3] rounded-full pl-11 pr-4 py-2.5 text-sm text-[#06312d] placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#07765A]"
          />
        </div>

        <div className="bg-white border border-[#E6D8C3] rounded-full p-1 inline-flex items-center gap-1 w-fit">
          {['All', 'Repeat', 'First-Time'].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => handleFilterChange(type)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                filterType === type
                  ? 'bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white'
                  : 'text-gray-600 hover:text-[#06312d]'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Client Directory Table */}
      <div className="bg-white rounded-2xl border border-[#E6D8C3] p-6 shadow-2xs">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-bold text-[#06312d]">
            Unique Client Directory
          </h2>
          <span className="text-xs text-gray-600">
            Showing {paginatedClients.length} of {filteredClients.length} clients
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#F5EBDD] text-[#06312d]">
              <tr className="border-b border-[#E6D8C3] text-[11px] font-bold uppercase tracking-wider text-[#06312d]">
                <th className="py-3 pr-4">CLIENT</th>
                <th className="py-3 px-4">WHATSAPP</th>
                <th className="py-3 px-4">SESSIONS</th>
                <th className="py-3 px-4">TOTAL SPENT</th>
                <th className="py-3 px-4">PREFERRED THERAPIST</th>
                <th className="py-3 pl-4">LAST BOOKING</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6D8C3]/60 text-sm">
              {paginatedClients.length > 0 ? (
                paginatedClients.map((c) => (
                  <tr key={c.id} className="hover:bg-[#FFF9F0] transition">
                    <td className="py-3.5 pr-4">
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-8 h-8 rounded-lg ${c.color} text-white text-xs font-bold flex items-center justify-center shrink-0`}
                        >
                          {c.initials}
                        </span>
                        <div>
                          <p className="font-semibold text-[#06312d]">{c.name}</p>
                          <p className="text-xs text-gray-600">{c.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-gray-600 text-xs font-medium">
                      {c.whatsapp}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#06312d]">
                      {c.sessionsCount}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#07765A]">
                      {c.totalSpent}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-gray-700">
                      {c.preferredTherapist}
                    </td>
                    <td className="py-3.5 pl-4">
                      <p className="font-medium text-gray-700">
                        {c.lastBookingDate}
                      </p>
                      <p className="inline-flex items-center gap-1 text-xs text-gray-600 mt-0.5">
                        {c.lastSessionType === 'Video' ? (
                          <Video className="w-3 h-3 text-[#07765A]" />
                        ) : (
                          <Phone className="w-3 h-3 text-[#07765A]" />
                        )}
                        <span>
                          {c.lastSessionType} &bull; {c.lastSessionDuration}
                        </span>
                      </p>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="py-10 text-center text-sm text-gray-600"
                  >
                    No clients match your search or filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Bottom Pagination Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 mt-4 border-t border-[#E6D8C3]">
          <p className="text-xs text-gray-600">
            Showing {filteredClients.length === 0 ? 0 : startIndex + 1}–
            {Math.min(startIndex + itemsPerPage, filteredClients.length)} of{' '}
            {filteredClients.length} clients
          </p>

          <div className="flex items-center gap-1.5">
            {/* Previous Button */}
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={safeCurrentPage === 1}
              aria-label="Previous page"
              className={`w-8 h-8 rounded-lg border border-[#E6D8C3] flex items-center justify-center transition ${
                safeCurrentPage === 1
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-[#06312d] hover:bg-[#FFF9F0] cursor-pointer'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Page Number Buttons */}
            {getPageNumbers().map((page, index) =>
              page === '...' ? (
                <span
                  key={`ellipsis-${index}`}
                  className="px-2 text-xs text-gray-600 select-none"
                >
                  ...
                </span>
              ) : (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    safeCurrentPage === page
                      ? 'bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white shadow-2xs'
                      : 'bg-white border border-[#E6D8C3] text-gray-600 hover:bg-[#FFF9F0]'
                  }`}
                >
                  {page}
                </button>
              )
            )}

            {/* Next Button */}
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={safeCurrentPage === totalPages}
              aria-label="Next page"
              className={`w-8 h-8 rounded-lg border border-[#E6D8C3] flex items-center justify-center transition ${
                safeCurrentPage === totalPages
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-[#06312d] hover:bg-[#FFF9F0] cursor-pointer'
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
