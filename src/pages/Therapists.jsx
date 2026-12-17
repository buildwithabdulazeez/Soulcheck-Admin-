// import React, { useState } from 'react'
// import {
//   Plus,
//   Stethoscope,
//   CheckCircle2,
//   Hourglass,
//   Ban,
//   Search,
//   ChevronLeft,
//   ChevronRight,
//   X,
//   Pencil,
//   Trash2,
// } from 'lucide-react'

// const initialTherapists = [
//   {
//     id: 1,
//     initials: 'AB',
//     avatarBg: 'bg-[#06312d]',
//     name: 'Dr. Aisha Bello',
//     email: 'aisha.bello@soulcheck.ng',
//     specialty: 'Depression',
//     experience: '10 Yrs',
//     experienceYears: 10,
//     sessions: 148,
//     status: 'Active',
//   },
//   {
//     id: 2,
//     initials: 'SO',
//     avatarBg: 'bg-[#07765A]',
//     name: 'Dr. Sarah Okoro',
//     email: 'sarah.okoro@soulcheck.ng',
//     specialty: 'Anxiety',
//     experience: '7 Yrs',
//     experienceYears: 7,
//     sessions: 213,
//     status: 'Active',
//   },
//   {
//     id: 3,
//     initials: 'MA',
//     avatarBg: 'bg-amber-600',
//     name: 'Dr. Musa Ade',
//     email: 'musa.ade@soulcheck.ng',
//     specialty: 'Trauma',
//     experience: '8 Yrs',
//     experienceYears: 8,
//     sessions: null,
//     status: 'Pending',
//   },
//   {
//     id: 4,
//     initials: 'LT',
//     avatarBg: 'bg-rose-600',
//     name: 'Dr. Lola Taiwo',
//     email: 'lola.taiwo@soulcheck.ng',
//     specialty: 'Relationship',
//     experience: '5 Yrs',
//     experienceYears: 5,
//     sessions: null,
//     status: 'Pending',
//   },
//   {
//     id: 5,
//     initials: 'KO',
//     avatarBg: 'bg-[#0c3e3b]',
//     name: 'Dr. Kolade Osei',
//     email: 'kolade.osei@soulcheck.ng',
//     specialty: 'Grief',
//     experience: '10 Yrs',
//     experienceYears: 10,
//     sessions: 148,
//     status: 'Active',
//   },
//   {
//     id: 6,
//     initials: 'FN',
//     avatarBg: 'bg-gray-700',
//     name: 'Dr. Funke Nwosu',
//     email: 'funke.nwosu@soulcheck.ng',
//     specialty: 'Anxiety',
//     experience: '10 Yrs',
//     experienceYears: 10,
//     sessions: 148,
//     status: 'Active',
//   },
// ]

// const getInitials = (fullName) => {
//   const initials = fullName
//     .replace(/^Dr\.?\s+/i, '')
//     .split(' ')
//     .filter(Boolean)
//     .map((n) => n[0])
//     .join('')
//     .toUpperCase()
//     .slice(0, 2)
//   return initials || 'TH'
// }

// export default function Therapists() {
//   const [therapists, setTherapists] = useState(initialTherapists)
//   const [searchQuery, setSearchQuery] = useState('')
//   const [specialtyFilter, setSpecialtyFilter] = useState('All Specialties')
//   const [statusDropdown, setStatusDropdown] = useState('All Status')
//   const [activeTab, setActiveTab] = useState('All')
//   const [sortBy, setSortBy] = useState('Newest')

//   const [isAddModalOpen, setIsAddModalOpen] = useState(false)
//   const [newTherapist, setNewTherapist] = useState({
//     name: '',
//     email: '',
//     specialty: 'Anxiety',
//     experienceYears: '',
//     status: 'Active',
//   })

//   const [editingTherapist, setEditingTherapist] = useState(null)
//   const [managingTherapist, setManagingTherapist] = useState(null)

//   const handleTabChange = (tab) => {
//     setActiveTab(tab)
//     setStatusDropdown(tab === 'All' ? 'All Status' : tab)
//   }

//   const handleStatusDropdownChange = (value) => {
//     setStatusDropdown(value)
//     setActiveTab(value === 'All Status' ? 'All' : value)
//   }

//   const handleAddTherapist = (e) => {
//     e.preventDefault()
//     if (!newTherapist.name.trim() || !newTherapist.email.trim()) return

//     const years = parseInt(newTherapist.experienceYears, 10) || 1

//     const created = {
//       id: Date.now(),
//       initials: getInitials(newTherapist.name),
//       avatarBg: 'bg-[#07765A]',
//       name: newTherapist.name.trim(),
//       email: newTherapist.email.trim(),
//       specialty: newTherapist.specialty,
//       experience: `${years} Yrs`,
//       experienceYears: years,
//       sessions: null,
//       status: newTherapist.status,
//     }

//     setTherapists([created, ...therapists])
//     setNewTherapist({
//       name: '',
//       email: '',
//       specialty: 'Anxiety',
//       experienceYears: '',
//       status: 'Active',
//     })
//     setIsAddModalOpen(false)
//   }

//   const handleUpdateTherapist = (e) => {
//     e.preventDefault()
//     if (!editingTherapist.name.trim() || !editingTherapist.email.trim()) return

//     const years = parseInt(editingTherapist.experienceYears, 10) || 1

//     setTherapists(
//       therapists.map((t) =>
//         t.id === editingTherapist.id
//           ? {
//               ...t,
//               initials: getInitials(editingTherapist.name),
//               name: editingTherapist.name.trim(),
//               email: editingTherapist.email.trim(),
//               specialty: editingTherapist.specialty,
//               experience: `${years} Yrs`,
//               experienceYears: years,
//               status: editingTherapist.status,
//             }
//           : t
//       )
//     )
//     setEditingTherapist(null)
//   }

//   const handleDeactivateTherapist = (id) => {
//     setTherapists(
//       therapists.map((t) => (t.id === id ? { ...t, status: 'Inactive' } : t))
//     )
//     setManagingTherapist(null)
//   }

//   const handleDeleteTherapist = (id) => {
//     setTherapists(therapists.filter((t) => t.id !== id))
//     setManagingTherapist(null)
//   }

//   const filteredTherapists = therapists
//     .filter((t) => {
//       const matchesSearch =
//         t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         t.email.toLowerCase().includes(searchQuery.toLowerCase())
//       const matchesSpecialty =
//         specialtyFilter === 'All Specialties' || t.specialty === specialtyFilter
//       const matchesStatus = activeTab === 'All' || t.status === activeTab
//       return matchesSearch && matchesSpecialty && matchesStatus
//     })
//     .sort((a, b) => {
//       if (sortBy === 'Experience') return b.experienceYears - a.experienceYears
//       if (sortBy === 'Sessions') return (b.sessions || 0) - (a.sessions || 0)
//       return b.id - a.id
//     })

//   const totalCount = therapists.length
//   const activeCount = therapists.filter((t) => t.status === 'Active').length
//   const pendingCount = therapists.filter((t) => t.status === 'Pending').length
//   const inactiveCount = therapists.filter((t) => t.status === 'Inactive').length

//   return (
//     <div className="space-y-6">
//       {/* Top Page Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl sm:text-3xl font-bold text-[#06312d]">
//             Therapists
//           </h1>
//           <p className="text-xs sm:text-sm text-gray-600 mt-1">
//             Manage all registered and pending therapists on the platform.
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={() => setIsAddModalOpen(true)}
//           className="inline-flex items-center justify-center gap-2 bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] hover:opacity-95 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full shadow-2xs transition cursor-pointer w-fit"
//         >
//           <Plus className="w-4 h-4" />
//           <span>Add Therapist</span>
//         </button>
//       </div>

//       {/* 4 Summary Metric Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
//         <div className="bg-white rounded-2xl border border-[#E6D8C3] p-5 shadow-2xs flex items-center gap-4">
//           <div className="w-11 h-11 rounded-full bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white flex items-center justify-center shrink-0">
//             <Stethoscope className="w-5 h-5" />
//           </div>
//           <div>
//             <p className="text-2xl font-bold text-[#06312d]">{totalCount}</p>
//             <p className="text-[11px] font-bold uppercase tracking-wider text-gray-600">
//               TOTAL THERAPISTS
//             </p>
//           </div>
//         </div>

//         <div className="bg-white rounded-2xl border border-[#E6D8C3] p-5 shadow-2xs flex items-center gap-4">
//           <div className="w-11 h-11 rounded-full bg-[#E8F5EE] text-[#07765A] flex items-center justify-center shrink-0">
//             <CheckCircle2 className="w-5 h-5" />
//           </div>
//           <div>
//             <p className="text-2xl font-bold text-[#06312d]">{activeCount}</p>
//             <p className="text-xs font-medium text-gray-600">Active</p>
//           </div>
//         </div>

//         <div className="bg-white rounded-2xl border border-[#E6D8C3] p-5 shadow-2xs flex items-center gap-4">
//           <div className="w-11 h-11 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
//             <Hourglass className="w-5 h-5" />
//           </div>
//           <div>
//             <p className="text-2xl font-bold text-[#06312d]">{pendingCount}</p>
//             <p className="text-xs font-medium text-gray-600">Pending Review</p>
//           </div>
//         </div>

//         <div className="bg-white rounded-2xl border border-[#E6D8C3] p-5 shadow-2xs flex items-center gap-4">
//           <div className="w-11 h-11 rounded-full bg-rose-50 text-rose-700 flex items-center justify-center shrink-0">
//             <Ban className="w-5 h-5" />
//           </div>
//           <div>
//             <p className="text-2xl font-bold text-[#06312d]">{inactiveCount}</p>
//             <p className="text-xs font-medium text-gray-600">Inactive</p>
//           </div>
//         </div>
//       </div>

//       {/* Search & Filter Controls Row */}
//       <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
//         <div className="md:col-span-5 relative">
//           <Search className="w-4 h-4 text-gray-600 absolute left-4 top-1/2 -translate-y-1/2" />
//           <input
//             type="text"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             placeholder="Search therapist name or email"
//             className="w-full bg-[#F5EBDD] border border-[#E6D8C3] rounded-full pl-10 pr-4 py-2.5 text-xs sm:text-sm text-[#06312d] placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#07765A]/30 focus:border-[#07765A]"
//           />
//         </div>

//         <div className="md:col-span-3">
//           <select
//             value={specialtyFilter}
//             onChange={(e) => setSpecialtyFilter(e.target.value)}
//             className="w-full bg-[#F5EBDD] border border-[#E6D8C3] rounded-full px-4 py-2.5 text-xs sm:text-sm font-medium text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]/30 focus:border-[#07765A] cursor-pointer"
//           >
//             <option value="All Specialties">All Specialties</option>
//             <option value="Depression">Depression</option>
//             <option value="Anxiety">Anxiety</option>
//             <option value="Trauma">Trauma</option>
//             <option value="Relationship">Relationship</option>
//             <option value="Grief">Grief</option>
//           </select>
//         </div>

//         <div className="md:col-span-2">
//           <select
//             value={statusDropdown}
//             onChange={(e) => handleStatusDropdownChange(e.target.value)}
//             className="w-full bg-[#F5EBDD] border border-[#E6D8C3] rounded-full px-4 py-2.5 text-xs sm:text-sm font-medium text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]/30 focus:border-[#07765A] cursor-pointer"
//           >
//             <option value="All Status">All Status</option>
//             <option value="Active">Active</option>
//             <option value="Pending">Pending</option>
//             <option value="Inactive">Inactive</option>
//           </select>
//         </div>

//         <div className="md:col-span-2">
//           <select
//             value={sortBy}
//             onChange={(e) => setSortBy(e.target.value)}
//             className="w-full bg-[#F5EBDD] border border-[#E6D8C3] rounded-full px-4 py-2.5 text-xs sm:text-sm font-medium text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]/30 focus:border-[#07765A] cursor-pointer"
//           >
//             <option value="Newest">Sort: Newest</option>
//             <option value="Experience">Sort: Experience</option>
//             <option value="Sessions">Sort: Sessions</option>
//           </select>
//         </div>
//       </div>

//       {/* Status Segmented Tabs Pill */}
//       <div className="inline-flex flex-wrap items-center gap-2 bg-white border border-[#E6D8C3] rounded-full p-1.5 shadow-2xs">
//         {[
//           { label: 'All', count: totalCount },
//           { label: 'Active', count: activeCount },
//           { label: 'Pending', count: pendingCount },
//           { label: 'Inactive', count: inactiveCount },
//         ].map((tab) => {
//           const isActive = activeTab === tab.label
//           return (
//             <button
//               key={tab.label}
//               type="button"
//               onClick={() => handleTabChange(tab.label)}
//               className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
//                 isActive
//                   ? 'bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white'
//                   : 'text-gray-600 hover:text-[#06312d]'
//               }`}
//             >
//               <span>{tab.label}</span>
//               <span
//                 className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
//                   isActive
//                     ? 'bg-white/20 text-white'
//                     : 'bg-[#F5EBDD] text-[#06312d]'
//                 }`}
//               >
//                 {tab.count}
//               </span>
//             </button>
//           )
//         })}
//       </div>

//       {/* Main Therapists Table Card */}
//       <div className="bg-white rounded-2xl border border-[#E6D8C3] p-6 shadow-2xs">
//         <div className="flex items-center justify-between mb-6">
//           <div className="flex items-center gap-2">
//             <span className="w-2 h-2 rounded-full bg-amber-500"></span>
//             <h2 className="text-sm sm:text-base font-bold text-[#06312d]">
//               {activeTab === 'All' ? 'All Therapists' : `${activeTab} Therapists`}
//             </h2>
//           </div>

//           <span className="text-xs text-gray-600">
//             Showing {filteredTherapists.length} of {totalCount}
//           </span>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead className="bg-[#F5EBDD] text-[#06312d]">
//               <tr className="border-b border-[#E6D8C3] text-[11px] font-bold uppercase tracking-wider text-[#06312d]">
//                 <th className="py-3 pr-4">THERAPIST</th>
//                 <th className="py-3 px-4">SPECIALTY</th>
//                 <th className="py-3 px-4">EXPERIENCE</th>
//                 <th className="py-3 px-4">SESSIONS</th>
//                 <th className="py-3 px-4">STATUS</th>
//                 <th className="py-3 pl-4 text-right">ACTIONS</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-[#E6D8C3]/60 text-sm">
//               {filteredTherapists.length > 0 ? (
//                 filteredTherapists.map((therapist) => (
//                   <tr key={therapist.id} className="hover:bg-[#FFF9F0] transition">
//                     {/* Therapist */}
//                     <td className="py-4 pr-4">
//                       <div className="flex items-center gap-3">
//                         <span
//                           className={`w-9 h-9 rounded-lg ${therapist.avatarBg} text-white text-xs font-bold flex items-center justify-center shrink-0`}
//                         >
//                           {therapist.initials}
//                         </span>
//                         <div>
//                           <p className="font-semibold text-[#06312d] text-xs sm:text-sm">
//                             {therapist.name}
//                           </p>
//                           <p className="text-[11px] text-gray-600">
//                             {therapist.email}
//                           </p>
//                         </div>
//                       </div>
//                     </td>

//                     {/* Specialty */}
//                     <td className="py-4 px-4">
//                       <span className="inline-block bg-[#F5EBDD] text-[#06312d] text-xs font-medium px-3.5 py-1 rounded-full">
//                         {therapist.specialty}
//                       </span>
//                     </td>

//                     {/* Experience */}
//                     <td className="py-4 px-4">
//                       <span className="inline-block bg-[#FFF9F0] border border-[#E6D8C3] text-gray-700 text-xs font-medium px-3.5 py-1 rounded-full">
//                         {therapist.experience}
//                       </span>
//                     </td>

//                     {/* Sessions */}
//                     <td className="py-4 px-4 text-xs sm:text-sm font-medium text-gray-700">
//                       {therapist.sessions !== null ? therapist.sessions : '-'}
//                     </td>

//                     {/* Status */}
//                     <td className="py-4 px-4">
//                       {therapist.status === 'Active' && (
//                         <span className="inline-flex items-center gap-1.5 bg-[#E8F5EE] border border-[#07765A]/20 text-[#07765A] text-xs font-semibold px-3.5 py-1 rounded-full">
//                           <span className="w-1.5 h-1.5 rounded-full bg-[#07765A]"></span>
//                           Active
//                         </span>
//                       )}
//                       {therapist.status === 'Pending' && (
//                         <span className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold px-3.5 py-1 rounded-full">
//                           <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
//                           Pending
//                         </span>
//                       )}
//                       {therapist.status === 'Inactive' && (
//                         <span className="inline-flex items-center gap-1.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold px-3.5 py-1 rounded-full">
//                           <span className="w-1.5 h-1.5 rounded-full bg-rose-600"></span>
//                           Inactive
//                         </span>
//                       )}
//                     </td>

//                     {/* Actions: Edit & Trash */}
//                     <td className="py-4 pl-4 text-right">
//                       <div className="inline-flex items-center justify-end gap-2">
//                         <button
//                           type="button"
//                           onClick={() => setEditingTherapist({ ...therapist })}
//                           title="Edit therapist"
//                           aria-label={`Edit ${therapist.name}`}
//                           className="w-8 h-8 rounded-lg border border-[#E6D8C3] hover:border-[#07765A] hover:bg-[#E8F5EE] text-gray-600 hover:text-[#07765A] inline-flex items-center justify-center transition cursor-pointer"
//                         >
//                           <Pencil className="w-3.5 h-3.5" />
//                         </button>

//                         <button
//                           type="button"
//                           onClick={() => setManagingTherapist(therapist)}
//                           title="Deactivate or delete therapist"
//                           aria-label={`Deactivate or delete ${therapist.name}`}
//                           className="w-8 h-8 rounded-lg border border-[#E6D8C3] hover:border-rose-300 hover:bg-rose-50 text-gray-600 hover:text-rose-700 inline-flex items-center justify-center transition cursor-pointer"
//                         >
//                           <Trash2 className="w-3.5 h-3.5" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="6" className="py-10 text-center text-sm text-gray-600">
//                     No therapists match your current filters.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Bottom Footer Row */}
//         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 mt-4 border-t border-[#E6D8C3]">
//           <p className="text-xs text-gray-600">
//             Showing 1–{filteredTherapists.length} of {totalCount} therapists
//           </p>

//           <div className="flex items-center gap-1.5">
//             <button
//               type="button"
//               disabled
//               className="w-7 h-7 rounded-md border border-[#E6D8C3] text-gray-600 flex items-center justify-center cursor-not-allowed"
//               aria-label="Previous page"
//             >
//               <ChevronLeft className="w-3.5 h-3.5" />
//             </button>
//             <span className="w-7 h-7 rounded-md bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white text-xs font-bold flex items-center justify-center">
//               1
//             </span>
//             <button
//               type="button"
//               disabled
//               className="w-7 h-7 rounded-md border border-[#E6D8C3] text-gray-600 flex items-center justify-center cursor-not-allowed"
//               aria-label="Next page"
//             >
//               <ChevronRight className="w-3.5 h-3.5" />
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Add Therapist Modal */}
//       {isAddModalOpen && (
//         <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
//           <div className="bg-[#FFF9F0] border border-[#E6D8C3] rounded-2xl max-w-md w-full p-6 shadow-xl space-y-5">
//             <div className="flex items-center justify-between border-b border-[#E6D8C3] pb-3">
//               <h3 className="text-lg font-bold text-[#06312d]">
//                 Add New Therapist
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setIsAddModalOpen(false)}
//                 className="text-gray-600 hover:text-[#06312d] cursor-pointer"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleAddTherapist} className="space-y-4">
//               <div>
//                 <label className="block text-xs font-semibold text-[#06312d] mb-1">
//                   Full Name
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={newTherapist.name}
//                   onChange={(e) =>
//                     setNewTherapist({ ...newTherapist, name: e.target.value })
//                   }
//                   placeholder="e.g. Dr. Emeka Obi"
//                   className="w-full rounded-xl bg-white border border-[#E6D8C3] px-3.5 py-2.5 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
//                 />
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-[#06312d] mb-1">
//                   Email Address
//                 </label>
//                 <input
//                   type="email"
//                   required
//                   value={newTherapist.email}
//                   onChange={(e) =>
//                     setNewTherapist({ ...newTherapist, email: e.target.value })
//                   }
//                   placeholder="e.g. emeka.obi@soulcheck.ng"
//                   className="w-full rounded-xl bg-white border border-[#E6D8C3] px-3.5 py-2.5 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-3">
//                 <div>
//                   <label className="block text-xs font-semibold text-[#06312d] mb-1">
//                     Specialty
//                   </label>
//                   <select
//                     value={newTherapist.specialty}
//                     onChange={(e) =>
//                       setNewTherapist({
//                         ...newTherapist,
//                         specialty: e.target.value,
//                       })
//                     }
//                     className="w-full rounded-xl bg-white border border-[#E6D8C3] px-3 py-2.5 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
//                   >
//                     <option value="Depression">Depression</option>
//                     <option value="Anxiety">Anxiety</option>
//                     <option value="Trauma">Trauma</option>
//                     <option value="Relationship">Relationship</option>
//                     <option value="Grief">Grief</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold text-[#06312d] mb-1">
//                     Experience (Years)
//                   </label>
//                   <input
//                     type="number"
//                     min="1"
//                     max="50"
//                     required
//                     value={newTherapist.experienceYears}
//                     onChange={(e) =>
//                       setNewTherapist({
//                         ...newTherapist,
//                         experienceYears: e.target.value,
//                       })
//                     }
//                     placeholder="e.g. 6"
//                     className="w-full rounded-xl bg-white border border-[#E6D8C3] px-3.5 py-2.5 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-[#06312d] mb-1">
//                   Initial Status
//                 </label>
//                 <select
//                   value={newTherapist.status}
//                   onChange={(e) =>
//                     setNewTherapist({ ...newTherapist, status: e.target.value })
//                   }
//                   className="w-full rounded-xl bg-white border border-[#E6D8C3] px-3 py-2.5 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
//                 >
//                   <option value="Active">Active</option>
//                   <option value="Pending">Pending</option>
//                   <option value="Inactive">Inactive</option>
//                 </select>
//               </div>

//               <div className="flex items-center gap-3 pt-2">
//                 <button
//                   type="button"
//                   onClick={() => setIsAddModalOpen(false)}
//                   className="flex-1 bg-[#F5EBDD] hover:bg-[#ebd9c3] border border-[#E6D8C3] text-[#06312d] text-xs font-semibold py-2.5 rounded-full cursor-pointer"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="flex-1 bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] hover:opacity-95 text-white text-xs font-semibold py-2.5 rounded-full cursor-pointer"
//                 >
//                   Save Therapist
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Edit Therapist Modal */}
//       {editingTherapist && (
//         <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
//           <div className="bg-[#FFF9F0] border border-[#E6D8C3] rounded-2xl max-w-md w-full p-6 shadow-xl space-y-5">
//             <div className="flex items-center justify-between border-b border-[#E6D8C3] pb-3">
//               <h3 className="text-lg font-bold text-[#06312d]">
//                 Edit Therapist Details
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setEditingTherapist(null)}
//                 className="text-gray-600 hover:text-[#06312d] cursor-pointer"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleUpdateTherapist} className="space-y-4">
//               <div>
//                 <label className="block text-xs font-semibold text-[#06312d] mb-1">
//                   Full Name
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={editingTherapist.name}
//                   onChange={(e) =>
//                     setEditingTherapist({
//                       ...editingTherapist,
//                       name: e.target.value,
//                     })
//                   }
//                   className="w-full rounded-xl bg-white border border-[#E6D8C3] px-3.5 py-2.5 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
//                 />
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-[#06312d] mb-1">
//                   Email Address
//                 </label>
//                 <input
//                   type="email"
//                   required
//                   value={editingTherapist.email}
//                   onChange={(e) =>
//                     setEditingTherapist({
//                       ...editingTherapist,
//                       email: e.target.value,
//                     })
//                   }
//                   className="w-full rounded-xl bg-white border border-[#E6D8C3] px-3.5 py-2.5 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-3">
//                 <div>
//                   <label className="block text-xs font-semibold text-[#06312d] mb-1">
//                     Specialty
//                   </label>
//                   <select
//                     value={editingTherapist.specialty}
//                     onChange={(e) =>
//                       setEditingTherapist({
//                         ...editingTherapist,
//                         specialty: e.target.value,
//                       })
//                     }
//                     className="w-full rounded-xl bg-white border border-[#E6D8C3] px-3 py-2.5 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
//                   >
//                     <option value="Depression">Depression</option>
//                     <option value="Anxiety">Anxiety</option>
//                     <option value="Trauma">Trauma</option>
//                     <option value="Relationship">Relationship</option>
//                     <option value="Grief">Grief</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold text-[#06312d] mb-1">
//                     Experience (Years)
//                   </label>
//                   <input
//                     type="number"
//                     min="1"
//                     max="50"
//                     required
//                     value={editingTherapist.experienceYears}
//                     onChange={(e) =>
//                       setEditingTherapist({
//                         ...editingTherapist,
//                         experienceYears: e.target.value,
//                       })
//                     }
//                     className="w-full rounded-xl bg-white border border-[#E6D8C3] px-3.5 py-2.5 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-[#06312d] mb-1">
//                   Status
//                 </label>
//                 <select
//                   value={editingTherapist.status}
//                   onChange={(e) =>
//                     setEditingTherapist({
//                       ...editingTherapist,
//                       status: e.target.value,
//                     })
//                   }
//                   className="w-full rounded-xl bg-white border border-[#E6D8C3] px-3 py-2.5 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
//                 >
//                   <option value="Active">Active</option>
//                   <option value="Pending">Pending</option>
//                   <option value="Inactive">Inactive</option>
//                 </select>
//               </div>

//               <div className="flex items-center gap-3 pt-2">
//                 <button
//                   type="button"
//                   onClick={() => setEditingTherapist(null)}
//                   className="flex-1 bg-[#F5EBDD] hover:bg-[#ebd9c3] border border-[#E6D8C3] text-[#06312d] text-xs font-semibold py-2.5 rounded-full cursor-pointer"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="flex-1 bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] hover:opacity-95 text-white text-xs font-semibold py-2.5 rounded-full cursor-pointer"
//                 >
//                   Update Therapist
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Deactivate or Permanently Delete Modal */}
//       {managingTherapist && (
//         <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
//           <div className="bg-[#FFF9F0] border border-[#E6D8C3] rounded-2xl max-w-md w-full p-6 shadow-xl space-y-5">
//             <div className="flex items-center justify-between border-b border-[#E6D8C3] pb-3">
//               <div className="flex items-center gap-2.5">
//                 <div className="w-8 h-8 rounded-full bg-rose-50 text-rose-700 flex items-center justify-center">
//                   <Trash2 className="w-4 h-4" />
//                 </div>
//                 <h3 className="text-lg font-bold text-[#06312d]">
//                   Manage Therapist
//                 </h3>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setManagingTherapist(null)}
//                 className="text-gray-600 hover:text-[#06312d] cursor-pointer"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <div className="space-y-2 text-sm text-gray-700">
//               <p>
//                 What would you like to do with{' '}
//                 <span className="font-bold text-[#06312d]">
//                   {managingTherapist.name}
//                 </span>
//                 ?
//               </p>
//               <p className="text-xs text-gray-600 leading-relaxed">
//                 Deactivating sets their status to{' '}
//                 <span className="font-semibold text-[#06312d]">Inactive</span> so
//                 they can be reactivated later, while permanent deletion removes
//                 their record completely.
//               </p>
//             </div>

//             <div className="space-y-2.5 pt-1">
//               {managingTherapist.status !== 'Inactive' && (
//                 <button
//                   type="button"
//                   onClick={() => handleDeactivateTherapist(managingTherapist.id)}
//                   className="w-full bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-700 text-xs font-semibold py-2.5 rounded-full flex items-center justify-center gap-2 transition cursor-pointer"
//                 >
//                   <Ban className="w-3.5 h-3.5" />
//                   <span>Deactivate Therapist (Set Inactive)</span>
//                 </button>
//               )}

//               <button
//                 type="button"
//                 onClick={() => handleDeleteTherapist(managingTherapist.id)}
//                 className="w-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold py-2.5 rounded-full flex items-center justify-center gap-2 transition cursor-pointer"
//               >
//                 <Trash2 className="w-3.5 h-3.5" />
//                 <span>Delete Permanently</span>
//               </button>

//               <button
//                 type="button"
//                 onClick={() => setManagingTherapist(null)}
//                 className="w-full bg-[#F5EBDD] hover:bg-[#ebd9c3] border border-[#E6D8C3] text-[#06312d] text-xs font-semibold py-2.5 rounded-full transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }
import React, { useState, useEffect } from 'react'
import {
  Plus,
  Stethoscope,
  CheckCircle2,
  Hourglass,
  Ban,
  Search,
  ChevronLeft,
  ChevronRight,
  X,
  Pencil,
  Trash2,
} from 'lucide-react'
import {
  getTherapists,
  createTherapist,
  updateTherapist,
  deactivateTherapist,
  deleteTherapist,
} from '../data/api'

const getInitials = (fullName = '') => {
  const initials = fullName
    .replace(/^Dr\.?\s+/i, '')
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
  return initials || 'TH'
}

export default function Therapists() {
  const [therapists, setTherapists] = useState([])
  const [counts, setCounts] = useState({
    total: 0,
    active: 0,
    pending: 0,
    inactive: 0,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [searchQuery, setSearchQuery] = useState('')
  const [specialtyFilter, setSpecialtyFilter] = useState('All Specialties')
  const [statusDropdown, setStatusDropdown] = useState('All Status')
  const [activeTab, setActiveTab] = useState('All')
  const [sortBy, setSortBy] = useState('Newest')

  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [newTherapist, setNewTherapist] = useState({
    name: '',
    email: '',
    specialty: 'Anxiety',
    experienceYears: '',
    status: 'Active',
  })

  const [editingTherapist, setEditingTherapist] = useState(null)
  const [managingTherapist, setManagingTherapist] = useState(null)

  const loadTherapists = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await getTherapists({
        search: searchQuery,
        specialty: specialtyFilter,
        status: activeTab,
        sortBy,
      })
      setTherapists(res.data?.therapists || [])
      if (res.data?.counts) {
        setCounts(res.data.counts)
      }
    } catch (err) {
      setError('Failed to load therapists. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTherapists()
  }, [searchQuery, specialtyFilter, activeTab, sortBy])

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    setStatusDropdown(tab === 'All' ? 'All Status' : tab)
  }

  const handleStatusDropdownChange = (value) => {
    setStatusDropdown(value)
    setActiveTab(value === 'All Status' ? 'All' : value)
  }

  const handleAddTherapist = async (e) => {
    e.preventDefault()
    if (!newTherapist.name.trim() || !newTherapist.email.trim()) return

    try {
      await createTherapist({
        name: newTherapist.name.trim(),
        email: newTherapist.email.trim(),
        specialty: newTherapist.specialty,
        experienceYears: parseInt(newTherapist.experienceYears, 10) || 1,
        status: newTherapist.status,
      })
      setNewTherapist({
        name: '',
        email: '',
        specialty: 'Anxiety',
        experienceYears: '',
        status: 'Active',
      })
      setIsAddModalOpen(false)
      loadTherapists()
    } catch (err) {
      alert(err.response?.data?.message || 'Unable to create therapist.')
    }
  }

  const handleUpdateTherapist = async (e) => {
    e.preventDefault()
    if (!editingTherapist.name.trim() || !editingTherapist.email.trim()) return

    try {
      await updateTherapist(editingTherapist._id, {
        name: editingTherapist.name.trim(),
        email: editingTherapist.email.trim(),
        specialty: editingTherapist.specialty,
        experienceYears: parseInt(editingTherapist.experienceYears, 10) || 1,
        status: editingTherapist.status,
      })
      setEditingTherapist(null)
      loadTherapists()
    } catch (err) {
      alert(err.response?.data?.message || 'Unable to update therapist.')
    }
  }

  const handleDeactivateTherapist = async (id) => {
    try {
      await deactivateTherapist(id)
      setManagingTherapist(null)
      loadTherapists()
    } catch (err) {
      alert(err.response?.data?.message || 'Unable to deactivate therapist.')
    }
  }

  const handleDeleteTherapist = async (id) => {
    try {
      await deleteTherapist(id)
      setManagingTherapist(null)
      loadTherapists()
    } catch (err) {
      alert(err.response?.data?.message || 'Unable to delete therapist.')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#06312d]">
            Therapists
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Manage all registered and pending therapists on the platform.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] hover:opacity-95 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full shadow-2xs transition cursor-pointer w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>Add Therapist</span>
        </button>
      </div>

      {error && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-medium text-rose-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-2xl border border-[#E6D8C3] p-5 shadow-2xs flex items-center gap-4">
          <div className="w-11 h-11 rounded-full bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white flex items-center justify-center shrink-0">
            <Stethoscope className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-bold text-[#06312d]">{counts.total}</p>
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-600">
              TOTAL THERAPISTS
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E6D8C3] p-5 shadow-2xs flex items-center gap-4">
          <div className="w-11 h-11 rounded-full bg-[#E8F5EE] text-[#07765A] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-bold text-[#06312d]">{counts.active}</p>
            <p className="text-xs font-medium text-gray-600">Active</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E6D8C3] p-5 shadow-2xs flex items-center gap-4">
          <div className="w-11 h-11 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
            <Hourglass className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-bold text-[#06312d]">{counts.pending}</p>
            <p className="text-xs font-medium text-gray-600">Pending Review</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E6D8C3] p-5 shadow-2xs flex items-center gap-4">
          <div className="w-11 h-11 rounded-full bg-rose-50 text-rose-700 flex items-center justify-center shrink-0">
            <Ban className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-bold text-[#06312d]">{counts.inactive}</p>
            <p className="text-xs font-medium text-gray-600">Inactive</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-gray-600 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search therapist name or email"
            className="w-full bg-[#F5EBDD] border border-[#E6D8C3] rounded-full pl-10 pr-4 py-2.5 text-xs sm:text-sm text-[#06312d] placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#07765A]/30 focus:border-[#07765A]"
          />
        </div>

        <div className="md:col-span-3">
          <select
            value={specialtyFilter}
            onChange={(e) => setSpecialtyFilter(e.target.value)}
            className="w-full bg-[#F5EBDD] border border-[#E6D8C3] rounded-full px-4 py-2.5 text-xs sm:text-sm font-medium text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]/30 focus:border-[#07765A] cursor-pointer"
          >
            <option value="All Specialties">All Specialties</option>
            <option value="Depression">Depression</option>
            <option value="Anxiety">Anxiety</option>
            <option value="Trauma">Trauma</option>
            <option value="Relationship">Relationship</option>
            <option value="Grief">Grief</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            value={statusDropdown}
            onChange={(e) => handleStatusDropdownChange(e.target.value)}
            className="w-full bg-[#F5EBDD] border border-[#E6D8C3] rounded-full px-4 py-2.5 text-xs sm:text-sm font-medium text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]/30 focus:border-[#07765A] cursor-pointer"
          >
            <option value="All Status">All Status</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full bg-[#F5EBDD] border border-[#E6D8C3] rounded-full px-4 py-2.5 text-xs sm:text-sm font-medium text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]/30 focus:border-[#07765A] cursor-pointer"
          >
            <option value="Newest">Sort: Newest</option>
            <option value="Experience">Sort: Experience</option>
            <option value="Sessions">Sort: Sessions</option>
          </select>
        </div>
      </div>

      <div className="inline-flex flex-wrap items-center gap-2 bg-white border border-[#E6D8C3] rounded-full p-1.5 shadow-2xs">
        {[
          { label: 'All', count: counts.total },
          { label: 'Active', count: counts.active },
          { label: 'Pending', count: counts.pending },
          { label: 'Inactive', count: counts.inactive },
        ].map((tab) => {
          const isActive = activeTab === tab.label
          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => handleTabChange(tab.label)}
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                isActive
                  ? 'bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white'
                  : 'text-gray-600 hover:text-[#06312d]'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-[#F5EBDD] text-[#06312d]'
                }`}
              >
                {tab.count}
              </span>
            </button>
          )
        })}
      </div>

      <div className="bg-white rounded-2xl border border-[#E6D8C3] p-6 shadow-2xs">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            <h2 className="text-sm sm:text-base font-bold text-[#06312d]">
              {activeTab === 'All' ? 'All Therapists' : `${activeTab} Therapists`}
            </h2>
          </div>

          <span className="text-xs text-gray-600">
            Showing {therapists.length} of {counts.total}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#F5EBDD] text-[#06312d]">
              <tr className="border-b border-[#E6D8C3] text-[11px] font-bold uppercase tracking-wider text-[#06312d]">
                <th className="py-3 pr-4">THERAPIST</th>
                <th className="py-3 px-4">SPECIALTY</th>
                <th className="py-3 px-4">EXPERIENCE</th>
                <th className="py-3 px-4">SESSIONS</th>
                <th className="py-3 px-4">STATUS</th>
                <th className="py-3 pl-4 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6D8C3]/60 text-sm">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-10 text-center text-sm text-gray-600">
                    Loading...
                  </td>
                </tr>
              ) : therapists.length > 0 ? (
                therapists.map((therapist) => (
                  <tr key={therapist._id} className="hover:bg-[#FFF9F0] transition">
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-lg bg-[#07765A] text-white text-xs font-bold flex items-center justify-center shrink-0">
                          {getInitials(therapist.name)}
                        </span>
                        <div>
                          <p className="font-semibold text-[#06312d] text-xs sm:text-sm">
                            {therapist.name}
                          </p>
                          <p className="text-[11px] text-gray-600">
                            {therapist.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <span className="inline-block bg-[#F5EBDD] text-[#06312d] text-xs font-medium px-3.5 py-1 rounded-full">
                        {therapist.specialty}
                      </span>
                    </td>

                    <td className="py-4 px-4">
                      <span className="inline-block bg-[#FFF9F0] border border-[#E6D8C3] text-gray-700 text-xs font-medium px-3.5 py-1 rounded-full">
                        {therapist.experienceYears || 1} Yrs
                      </span>
                    </td>

                    <td className="py-4 px-4 text-xs sm:text-sm font-medium text-gray-700">
                      {therapist.sessionsCount ?? '-'}
                    </td>

                    <td className="py-4 px-4">
                      {therapist.status === 'Active' && (
                        <span className="inline-flex items-center gap-1.5 bg-[#E8F5EE] border border-[#07765A]/20 text-[#07765A] text-xs font-semibold px-3.5 py-1 rounded-full">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#07765A]"></span>
                          Active
                        </span>
                      )}
                      {therapist.status === 'Pending' && (
                        <span className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold px-3.5 py-1 rounded-full">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
                          Pending
                        </span>
                      )}
                      {therapist.status === 'Inactive' && (
                        <span className="inline-flex items-center gap-1.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold px-3.5 py-1 rounded-full">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-600"></span>
                          Inactive
                        </span>
                      )}
                    </td>

                    <td className="py-4 pl-4 text-right">
                      <div className="inline-flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingTherapist({ ...therapist })}
                          title="Edit therapist"
                          aria-label={`Edit ${therapist.name}`}
                          className="w-8 h-8 rounded-lg border border-[#E6D8C3] hover:border-[#07765A] hover:bg-[#E8F5EE] text-gray-600 hover:text-[#07765A] inline-flex items-center justify-center transition cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => setManagingTherapist(therapist)}
                          title="Deactivate or delete therapist"
                          aria-label={`Deactivate or delete ${therapist.name}`}
                          className="w-8 h-8 rounded-lg border border-[#E6D8C3] hover:border-rose-300 hover:bg-rose-50 text-gray-600 hover:text-rose-700 inline-flex items-center justify-center transition cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-10 text-center text-sm text-gray-600">
                    No therapists match your current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 mt-4 border-t border-[#E6D8C3]">
          <p className="text-xs text-gray-600">
            Showing {therapists.length === 0 ? 0 : 1}–{therapists.length} of{' '}
            {counts.total} therapists
          </p>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled
              className="w-7 h-7 rounded-md border border-[#E6D8C3] text-gray-600 flex items-center justify-center cursor-not-allowed"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="w-7 h-7 rounded-md bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white text-xs font-bold flex items-center justify-center">
              1
            </span>
            <button
              type="button"
              disabled
              className="w-7 h-7 rounded-md border border-[#E6D8C3] text-gray-600 flex items-center justify-center cursor-not-allowed"
              aria-label="Next page"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-[#FFF9F0] border border-[#E6D8C3] rounded-2xl max-w-md w-full p-6 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-[#E6D8C3] pb-3">
              <h3 className="text-lg font-bold text-[#06312d]">
                Add New Therapist
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="text-gray-600 hover:text-[#06312d] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddTherapist} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#06312d] mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={newTherapist.name}
                  onChange={(e) =>
                    setNewTherapist({ ...newTherapist, name: e.target.value })
                  }
                  placeholder="e.g. Dr. Emeka Obi"
                  className="w-full rounded-xl bg-white border border-[#E6D8C3] px-3.5 py-2.5 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#06312d] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={newTherapist.email}
                  onChange={(e) =>
                    setNewTherapist({ ...newTherapist, email: e.target.value })
                  }
                  placeholder="e.g. emeka.obi@soulcheck.ng"
                  className="w-full rounded-xl bg-white border border-[#E6D8C3] px-3.5 py-2.5 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#06312d] mb-1">
                    Specialty
                  </label>
                  <select
                    value={newTherapist.specialty}
                    onChange={(e) =>
                      setNewTherapist({
                        ...newTherapist,
                        specialty: e.target.value,
                      })
                    }
                    className="w-full rounded-xl bg-white border border-[#E6D8C3] px-3 py-2.5 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
                  >
                    <option value="Depression">Depression</option>
                    <option value="Anxiety">Anxiety</option>
                    <option value="Trauma">Trauma</option>
                    <option value="Relationship">Relationship</option>
                    <option value="Grief">Grief</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#06312d] mb-1">
                    Experience (Years)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    required
                    value={newTherapist.experienceYears}
                    onChange={(e) =>
                      setNewTherapist({
                        ...newTherapist,
                        experienceYears: e.target.value,
                      })
                    }
                    placeholder="e.g. 6"
                    className="w-full rounded-xl bg-white border border-[#E6D8C3] px-3.5 py-2.5 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#06312d] mb-1">
                  Initial Status
                </label>
                <select
                  value={newTherapist.status}
                  onChange={(e) =>
                    setNewTherapist({ ...newTherapist, status: e.target.value })
                  }
                  className="w-full rounded-xl bg-white border border-[#E6D8C3] px-3 py-2.5 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
                >
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 bg-[#F5EBDD] hover:bg-[#ebd9c3] border border-[#E6D8C3] text-[#06312d] text-xs font-semibold py-2.5 rounded-full cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] hover:opacity-95 text-white text-xs font-semibold py-2.5 rounded-full cursor-pointer"
                >
                  Save Therapist
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {editingTherapist && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-[#FFF9F0] border border-[#E6D8C3] rounded-2xl max-w-md w-full p-6 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-[#E6D8C3] pb-3">
              <h3 className="text-lg font-bold text-[#06312d]">
                Edit Therapist Details
              </h3>
              <button
                type="button"
                onClick={() => setEditingTherapist(null)}
                className="text-gray-600 hover:text-[#06312d] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateTherapist} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#06312d] mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={editingTherapist.name}
                  onChange={(e) =>
                    setEditingTherapist({
                      ...editingTherapist,
                      name: e.target.value,
                    })
                  }
                  className="w-full rounded-xl bg-white border border-[#E6D8C3] px-3.5 py-2.5 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#06312d] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={editingTherapist.email}
                  onChange={(e) =>
                    setEditingTherapist({
                      ...editingTherapist,
                      email: e.target.value,
                    })
                  }
                  className="w-full rounded-xl bg-white border border-[#E6D8C3] px-3.5 py-2.5 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#06312d] mb-1">
                    Specialty
                  </label>
                  <select
                    value={editingTherapist.specialty}
                    onChange={(e) =>
                      setEditingTherapist({
                        ...editingTherapist,
                        specialty: e.target.value,
                      })
                    }
                    className="w-full rounded-xl bg-white border border-[#E6D8C3] px-3 py-2.5 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
                  >
                    <option value="Depression">Depression</option>
                    <option value="Anxiety">Anxiety</option>
                    <option value="Trauma">Trauma</option>
                    <option value="Relationship">Relationship</option>
                    <option value="Grief">Grief</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#06312d] mb-1">
                    Experience (Years)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    required
                    value={editingTherapist.experienceYears}
                    onChange={(e) =>
                      setEditingTherapist({
                        ...editingTherapist,
                        experienceYears: e.target.value,
                      })
                    }
                    className="w-full rounded-xl bg-white border border-[#E6D8C3] px-3.5 py-2.5 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#06312d] mb-1">
                  Status
                </label>
                <select
                  value={editingTherapist.status}
                  onChange={(e) =>
                    setEditingTherapist({
                      ...editingTherapist,
                      status: e.target.value,
                    })
                  }
                  className="w-full rounded-xl bg-white border border-[#E6D8C3] px-3 py-2.5 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
                >
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingTherapist(null)}
                  className="flex-1 bg-[#F5EBDD] hover:bg-[#ebd9c3] border border-[#E6D8C3] text-[#06312d] text-xs font-semibold py-2.5 rounded-full cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] hover:opacity-95 text-white text-xs font-semibold py-2.5 rounded-full cursor-pointer"
                >
                  Update Therapist
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {managingTherapist && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-[#FFF9F0] border border-[#E6D8C3] rounded-2xl max-w-md w-full p-6 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-[#E6D8C3] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-rose-50 text-rose-700 flex items-center justify-center">
                  <Trash2 className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-bold text-[#06312d]">
                  Manage Therapist
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setManagingTherapist(null)}
                className="text-gray-600 hover:text-[#06312d] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 text-sm text-gray-700">
              <p>
                What would you like to do with{' '}
                <span className="font-bold text-[#06312d]">
                  {managingTherapist.name}
                </span>
                ?
              </p>
              <p className="text-xs text-gray-600 leading-relaxed">
                Deactivating sets their status to{' '}
                <span className="font-semibold text-[#06312d]">Inactive</span> so
                they can be reactivated later, while permanent deletion removes
                their record completely.
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              {managingTherapist.status !== 'Inactive' && (
                <button
                  type="button"
                  onClick={() => handleDeactivateTherapist(managingTherapist._id)}
                  className="w-full bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-700 text-xs font-semibold py-2.5 rounded-full flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <Ban className="w-3.5 h-3.5" />
                  <span>Deactivate Therapist (Set Inactive)</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => handleDeleteTherapist(managingTherapist._id)}
                className="w-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold py-2.5 rounded-full flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Permanently</span>
              </button>

              <button
                type="button"
                onClick={() => setManagingTherapist(null)}
                className="w-full bg-[#F5EBDD] hover:bg-[#ebd9c3] border border-[#E6D8C3] text-[#06312d] text-xs font-semibold py-2.5 rounded-full transition cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}