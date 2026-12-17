// import React, { useState } from 'react'
// import { Link } from 'react-router-dom'
// import {
//   Stethoscope,
//   Users,
//   Calendar,
//   Banknote,
//   ArrowUpRight,
//   ArrowDownRight,
//   ArrowRight,
//   X,
//   CheckCircle2,
//   XCircle,
// } from 'lucide-react'

// export default function Dashboard() {
//   const [selectedApplicant, setSelectedApplicant] = useState(null)

//   return (
//     <div className="space-y-8">
//       {/* Page Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl sm:text-3xl font-bold text-[#06312d]">
//             Dashboard
//           </h1>
//           <p className="text-xs sm:text-sm text-gray-600 mt-1">
//             Welcome back; here's what's happening today.
//           </p>
//         </div>

//         <div className="inline-flex items-center gap-2 bg-white border border-[#E6D8C3] rounded-full px-4 py-2 text-xs font-semibold text-[#06312d] shadow-2xs w-fit">
//           <Calendar className="w-4 h-4 text-[#07765A]" />
//           <span>Monday, Nov 23, 2026</span>
//         </div>
//       </div>

//       {/* 4 KPI Stat Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
//         {/* Card 1: Total Therapists */}
//         <div className="bg-white rounded-2xl border border-[#E6D8C3] p-6 shadow-2xs border-t-4 border-t-[#07765A]">
//           <div className="flex items-center justify-between mb-4">
//             <div className="w-10 h-10 rounded-full bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white flex items-center justify-center">
//               <Stethoscope className="w-5 h-5" />
//             </div>
//             <span className="inline-flex items-center gap-0.5 text-xs font-bold text-[#07765A]">
//               <ArrowUpRight className="w-3.5 h-3.5" />4 %
//             </span>
//           </div>
//           <p className="text-3xl font-bold text-[#06312d]">32</p>
//           <p className="text-[11px] font-bold uppercase tracking-wider text-gray-600 mt-1">
//             TOTAL THERAPISTS
//           </p>
//         </div>

//         {/* Card 2: Unique Clients */}
//         <div className="bg-white rounded-2xl border border-[#E6D8C3] p-6 shadow-2xs border-t-4 border-t-[#43B692]">
//           <div className="flex items-center justify-between mb-4">
//             <div className="w-10 h-10 rounded-full bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white flex items-center justify-center">
//               <Users className="w-5 h-5" />
//             </div>
//             <span className="inline-flex items-center gap-0.5 text-xs font-bold text-[#07765A]">
//               <ArrowUpRight className="w-3.5 h-3.5" />12 %
//             </span>
//           </div>
//           <p className="text-3xl font-bold text-[#06312d]">418</p>
//           <p className="text-[11px] font-bold uppercase tracking-wider text-gray-600 mt-1">
//             UNIQUE CLIENTS
//           </p>
//         </div>

//         {/* Card 3: Bookings */}
//         <div className="bg-white rounded-2xl border border-[#E6D8C3] p-6 shadow-2xs border-t-4 border-t-amber-400">
//           <div className="flex items-center justify-between mb-4">
//             <div className="w-10 h-10 rounded-full bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white flex items-center justify-center">
//               <Calendar className="w-5 h-5" />
//             </div>
//             <span className="inline-flex items-center gap-0.5 text-xs font-bold text-rose-700">
//               <ArrowDownRight className="w-3.5 h-3.5" />2 %
//             </span>
//           </div>
//           <p className="text-3xl font-bold text-[#06312d]">12</p>
//           <p className="text-[11px] font-bold uppercase tracking-wider text-gray-600 mt-1">
//             BOOKINGS TODAY
//           </p>
//         </div>

//         {/* Card 4: Revenue Today */}
//         <div className="bg-white rounded-2xl border border-[#E6D8C3] p-6 shadow-2xs border-t-4 border-t-[#06312d]">
//           <div className="flex items-center justify-between mb-4">
//             <div className="w-10 h-10 rounded-full bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white flex items-center justify-center">
//               <Banknote className="w-5 h-5" />
//             </div>
//             <span className="inline-flex items-center gap-0.5 text-xs font-bold text-[#07765A]">
//               <ArrowUpRight className="w-3.5 h-3.5" />8 %
//             </span>
//           </div>
//           <p className="text-3xl font-bold text-[#06312d]">₦120k</p>
//           <p className="text-[11px] font-bold uppercase tracking-wider text-gray-600 mt-1">
//             REVENUE TODAY
//           </p>
//         </div>
//       </div>

//       {/* Recent Bookings Card */}
//       <div className="bg-white rounded-2xl border border-[#E6D8C3] p-6 shadow-2xs">
//         <div className="flex items-center justify-between mb-5">
//           <div className="flex items-center gap-2">
//             <span className="w-2 h-2 rounded-full bg-[#07765A]"></span>
//             <h2 className="text-base font-bold text-[#06312d]">Recent Bookings</h2>
//           </div>

//           <Link
//             to="/admin/bookings"
//             className="inline-flex items-center gap-1.5 bg-[#F5EBDD] hover:bg-[#ebd9c3] text-[#06312d] border border-[#E6D8C3] text-xs font-semibold px-4 py-2 rounded-full transition"
//           >
//             <span>View All Bookings</span>
//             <ArrowRight className="w-3.5 h-3.5" />
//           </Link>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead className="bg-[#F5EBDD] text-[#06312d]">
//               <tr className="border-b border-[#E6D8C3] text-[11px] font-bold uppercase tracking-wider text-[#06312d]">
//                 <th className="py-3 pr-4">CLIENT</th>
//                 <th className="py-3 px-4">THERAPIST</th>
//                 <th className="py-3 px-4">DATE</th>
//                 <th className="py-3 px-4">SESSION TYPE</th>
//                 <th className="py-3 pl-4">STATUS</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-[#E6D8C3]/60 text-sm">
//               {/* Row 1 */}
//               <tr className="hover:bg-[#FFF9F0] transition">
//                 <td className="py-3.5 pr-4">
//                   <div className="flex items-center gap-3">
//                     <span className="w-8 h-8 rounded-lg bg-[#06312d] text-white text-xs font-bold flex items-center justify-center shrink-0">
//                       TO
//                     </span>
//                     <div>
//                       <p className="font-semibold text-[#06312d]">Tolu Adeyemi</p>
//                       <p className="text-xs text-gray-600">tolu@gmail.com</p>
//                     </div>
//                   </div>
//                 </td>
//                 <td className="py-3.5 px-4 font-medium text-gray-700">
//                   Dr. Aisha Bello
//                 </td>
//                 <td className="py-3.5 px-4 text-gray-600">Nov 21, 2026</td>
//                 <td className="py-3.5 px-4 text-gray-600">Video Call</td>
//                 <td className="py-3.5 pl-4">
//                   <span className="inline-flex items-center gap-1.5 bg-[#E8F5EE] text-[#07765A] text-xs font-semibold px-3 py-1 rounded-full">
//                     <span className="w-1.5 h-1.5 rounded-full bg-[#07765A]"></span>
//                     Paid
//                   </span>
//                 </td>
//               </tr>

//               {/* Row 2 */}
//               <tr className="hover:bg-[#FFF9F0] transition">
//                 <td className="py-3.5 pr-4">
//                   <div className="flex items-center gap-3">
//                     <span className="w-8 h-8 rounded-lg bg-[#07765A] text-white text-xs font-bold flex items-center justify-center shrink-0">
//                       KE
//                     </span>
//                     <div>
//                       <p className="font-semibold text-[#06312d]">Kemi Lawal</p>
//                       <p className="text-xs text-gray-600">kemi.l@yahoo.com</p>
//                     </div>
//                   </div>
//                 </td>
//                 <td className="py-3.5 px-4 font-medium text-gray-700">
//                   Dr. Adebayo Funke
//                 </td>
//                 <td className="py-3.5 px-4 text-gray-600">Nov 22, 2026</td>
//                 <td className="py-3.5 px-4 text-gray-600">Phone Call</td>
//                 <td className="py-3.5 pl-4">
//                   <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full">
//                     <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
//                     Pending
//                   </span>
//                 </td>
//               </tr>

//               {/* Row 3 */}
//               <tr className="hover:bg-[#FFF9F0] transition">
//                 <td className="py-3.5 pr-4">
//                   <div className="flex items-center gap-3">
//                     <span className="w-8 h-8 rounded-lg bg-amber-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
//                       DA
//                     </span>
//                     <div>
//                       <p className="font-semibold text-[#06312d]">Daniel Eze</p>
//                       <p className="text-xs text-gray-600">daniel.eze@gmail.com</p>
//                     </div>
//                   </div>
//                 </td>
//                 <td className="py-3.5 px-4 font-medium text-gray-700">
//                   Dr. Sarah Okoro
//                 </td>
//                 <td className="py-3.5 px-4 text-gray-600">Nov 23, 2026</td>
//                 <td className="py-3.5 px-4 text-gray-600">Video Call</td>
//                 <td className="py-3.5 pl-4">
//                   <span className="inline-flex items-center gap-1.5 bg-[#E8F5EE] text-[#07765A] text-xs font-semibold px-3 py-1 rounded-full">
//                     <span className="w-1.5 h-1.5 rounded-full bg-[#07765A]"></span>
//                     Paid
//                   </span>
//                 </td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Pending Therapist Applications Card */}
//       <div className="bg-white rounded-2xl border border-[#E6D8C3] p-6 shadow-2xs">
//         <div className="flex items-center justify-between mb-5">
//           <div className="flex items-center gap-2">
//             <span className="w-2 h-2 rounded-full bg-amber-500"></span>
//             <h2 className="text-base font-bold text-[#06312d]">
//               Pending Therapist Applications
//             </h2>
//           </div>

//           <span className="bg-amber-50 text-amber-700 text-xs font-semibold px-3.5 py-1.5 rounded-full">
//             2 awaiting review
//           </span>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead className="bg-[#F5EBDD] text-[#06312d]">
//               <tr className="border-b border-[#E6D8C3] text-[11px] font-bold uppercase tracking-wider text-[#06312d]">
//                 <th className="py-3 pr-4">NAME</th>
//                 <th className="py-3 px-4">SPECIALTY</th>
//                 <th className="py-3 px-4">SUBMITTED</th>
//                 <th className="py-3 px-4">LANGUAGES</th>
//                 <th className="py-3 pl-4">ACTION</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-[#E6D8C3]/60 text-sm">
//               {/* Row 1 */}
//               <tr className="hover:bg-[#FFF9F0] transition">
//                 <td className="py-3.5 pr-4">
//                   <div className="flex items-center gap-3">
//                     <span className="w-8 h-8 rounded-lg bg-[#07765A] text-white text-xs font-bold flex items-center justify-center shrink-0">
//                       MA
//                     </span>
//                     <span className="font-semibold text-[#06312d]">
//                       Dr. Musa Ade
//                     </span>
//                   </div>
//                 </td>
//                 <td className="py-3.5 px-4">
//                   <span className="bg-[#F5EBDD] text-[#06312d] text-xs font-medium px-3 py-1 rounded-full">
//                     Trauma & PTSD
//                   </span>
//                 </td>
//                 <td className="py-3.5 px-4 text-gray-600">Nov 21, 2026</td>
//                 <td className="py-3.5 px-4 text-gray-600">English, Hausa</td>
//                 <td className="py-3.5 pl-4">
//                   <button
//                     type="button"
//                     onClick={() =>
//                       setSelectedApplicant({
//                         name: 'Dr. Musa Ade',
//                         specialty: 'Trauma & PTSD',
//                         languages: 'English, Hausa',
//                         license: 'Licensed Clinical Psychologist (8 Yrs)',
//                         bio: 'Experienced trauma specialist focused on helping young Nigerians heal from emotional stress and workplace burnout.',
//                       })
//                     }
//                     className="inline-flex items-center gap-1.5 bg-[#F5EBDD] border border-[#E6D8C3] hover:bg-[#ebd9c3] text-[#06312d] text-xs font-semibold px-4 py-1.5 rounded-full transition cursor-pointer"
//                   >
//                     <span>Review</span>
//                     <ArrowRight className="w-3.5 h-3.5" />
//                   </button>
//                 </td>
//               </tr>

//               {/* Row 2 */}
//               <tr className="hover:bg-[#FFF9F0] transition">
//                 <td className="py-3.5 pr-4">
//                   <div className="flex items-center gap-3">
//                     <span className="w-8 h-8 rounded-lg bg-rose-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
//                       LT
//                     </span>
//                     <span className="font-semibold text-[#06312d]">
//                       Dr. Lola Taiwo
//                     </span>
//                   </div>
//                 </td>
//                 <td className="py-3.5 px-4">
//                   <span className="bg-[#F5EBDD] text-[#06312d] text-xs font-medium px-3 py-1 rounded-full">
//                     Depression & Anxiety
//                   </span>
//                 </td>
//                 <td className="py-3.5 px-4 text-gray-600">Nov 22, 2026</td>
//                 <td className="py-3.5 px-4 text-gray-600">English, Yoruba</td>
//                 <td className="py-3.5 pl-4">
//                   <button
//                     type="button"
//                     onClick={() =>
//                       setSelectedApplicant({
//                         name: 'Dr. Lola Taiwo',
//                         specialty: 'Depression & Anxiety',
//                         languages: 'English, Yoruba',
//                         license: 'Counselling Psychologist, MSc (5 Yrs)',
//                         bio: 'Passionate about youth-friendly therapy, relationship guidance, and building healthy emotional habits.',
//                       })
//                     }
//                     className="inline-flex items-center gap-1.5 bg-[#F5EBDD] border border-[#E6D8C3] hover:bg-[#ebd9c3] text-[#06312d] text-xs font-semibold px-4 py-1.5 rounded-full transition cursor-pointer"
//                   >
//                     <span>Review</span>
//                     <ArrowRight className="w-3.5 h-3.5" />
//                   </button>
//                 </td>
//               </tr>
//               {/* Row 3 */}
//               <tr className="hover:bg-[#FFF9F0] transition">
//                 <td className="py-3.5 pr-4">
//                   <div className="flex items-center gap-3">
//                     <span className="w-8 h-8 rounded-lg bg-amber-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
//                       DA
//                     </span>
//                     <span className="font-semibold text-[#06312d]">
//                       Daniel
//                     </span>
//                   </div>
//                 </td>
//                 <td className="py-3.5 px-4">
//                   <span className="bg-[#F5EBDD] text-[#06312d] text-xs font-medium px-3 py-1 rounded-full">
//                     Depression 
//                   </span>
//                 </td>
//                 <td className="py-3.5 px-4 text-gray-600">Nov 22, 2026</td>
//                 <td className="py-3.5 px-4 text-gray-600">English, Yoruba</td>
//                 <td className="py-3.5 pl-4">
//                   <button
//                     type="button"
//                     onClick={() =>
//                       setSelectedApplicant({
//                         name: 'Dr. Lola Taiwo',
//                         specialty: 'Depression & Anxiety',
//                         languages: 'English, Yoruba',
//                         license: 'Counselling Psychologist, MSc (5 Yrs)',
//                         bio: 'Passionate about youth-friendly therapy, relationship guidance, and building healthy emotional habits.',
//                       })
//                     }
//                     className="inline-flex items-center gap-1.5 bg-[#F5EBDD] border border-[#E6D8C3] hover:bg-[#ebd9c3] text-[#06312d] text-xs font-semibold px-4 py-1.5 rounded-full transition cursor-pointer"
//                   >
//                     <span>Review</span>
//                     <ArrowRight className="w-3.5 h-3.5" />
//                   </button>
//                 </td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Review Applicant Pop-up Modal */}
//       {selectedApplicant && (
//         <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
//           <div className="bg-[#FFF9F0] border border-[#E6D8C3] rounded-2xl max-w-md w-full p-6 shadow-xl space-y-5">
//             <div className="flex items-center justify-between border-b border-[#E6D8C3] pb-3">
//               <h3 className="text-lg font-bold text-[#06312d]">
//                 Review Application
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setSelectedApplicant(null)}
//                 className="text-gray-600 hover:text-[#06312d] cursor-pointer"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <div className="space-y-3 text-sm">
//               <div>
//                 <p className="text-xs text-gray-600">Full Name</p>
//                 <p className="font-bold text-[#06312d]">{selectedApplicant.name}</p>
//               </div>
//               <div>
//                 <p className="text-xs text-gray-600">Credentials</p>
//                 <p className="font-medium text-gray-700">{selectedApplicant.license}</p>
//               </div>
//               <div>
//                 <p className="text-xs text-gray-600">Specialty & Languages</p>
//                 <p className="font-medium text-gray-700">
//                   {selectedApplicant.specialty} • {selectedApplicant.languages}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-xs text-gray-600">Bio</p>
//                 <p className="text-gray-600 leading-relaxed">{selectedApplicant.bio}</p>
//               </div>
//             </div>

//             <div className="flex items-center gap-3 pt-2">
//               <button
//                 type="button"
//                 onClick={() => {
//                   alert(`${selectedApplicant.name} approved!`)
//                   setSelectedApplicant(null)
//                 }}
//                 className="flex-1 bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] hover:opacity-95 text-white text-xs font-semibold py-2.5 rounded-full flex items-center justify-center gap-1.5 cursor-pointer"
//               >
//                 <CheckCircle2 className="w-4 h-4" />
//                 <span>Approve Therapist</span>
//               </button>

//               <button
//                 type="button"
//                 onClick={() => {
//                   alert(`${selectedApplicant.name} declined.`)
//                   setSelectedApplicant(null)
//                 }}
//                 className="flex-1 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold py-2.5 rounded-full flex items-center justify-center gap-1.5 cursor-pointer"
//               >
//                 <XCircle className="w-4 h-4" />
//                 <span>Decline</span>
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Stethoscope,
  Users,
  Calendar,
  Banknote,
  ArrowUpRight,
  ArrowRight,
  X,
  CheckCircle2,
  XCircle,
} from 'lucide-react'
import { getDashboard, approveApplication, declineApplication } from '../data/api'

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

const formatDate = (dateStr) => {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function Dashboard() {
  const [selectedApplicant, setSelectedApplicant] = useState(null)
  const [stats, setStats] = useState({
    totalTherapists: 0,
    activeTherapists: 0,
    pendingApplicationsCount: 0,
    unreadMessages: 0,
    publishedBlogs: 0,
    subscribersCount: 0,
  })
  const [pendingApplications, setPendingApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionLoading, setActionLoading] = useState(false)

  const loadDashboard = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await getDashboard()
      if (res.data?.stats) {
        setStats(res.data.stats)
      }
      setPendingApplications(res.data?.pendingApplications || [])
    } catch (err) {
      setError('Failed to load dashboard data. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDashboard()
  }, [])

  const handleApprove = async (id, name) => {
    setActionLoading(true)
    try {
      await approveApplication(id)
      alert(`${name} approved!`)
      setSelectedApplicant(null)
      loadDashboard()
    } catch (err) {
      alert(err.response?.data?.message || 'Unable to approve application.')
    } finally {
      setActionLoading(false)
    }
  }

  const handleDecline = async (id, name) => {
    setActionLoading(true)
    try {
      await declineApplication(id)
      alert(`${name} declined.`)
      setSelectedApplicant(null)
      loadDashboard()
    } catch (err) {
      alert(err.response?.data?.message || 'Unable to decline application.')
    } finally {
      setActionLoading(false)
    }
  }

  const todayFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#06312d]">
            Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Welcome back; here's what's happening today.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 bg-white border border-[#E6D8C3] rounded-full px-4 py-2 text-xs font-semibold text-[#06312d] shadow-2xs w-fit">
          <Calendar className="w-4 h-4 text-[#07765A]" />
          <span>{todayFormatted}</span>
        </div>
      </div>

      {error && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-medium text-rose-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-white rounded-2xl border border-[#E6D8C3] p-8 text-center text-sm text-gray-600">
          Loading...
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white rounded-2xl border border-[#E6D8C3] p-6 shadow-2xs border-t-4 border-t-[#07765A]">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-full bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white flex items-center justify-center">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <span className="inline-flex items-center gap-0.5 text-xs font-bold text-[#07765A]">
                  <ArrowUpRight className="w-3.5 h-3.5" /> Live
                </span>
              </div>
              <p className="text-3xl font-bold text-[#06312d]">
                {stats.totalTherapists}
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-600 mt-1">
                TOTAL THERAPISTS
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-[#E6D8C3] p-6 shadow-2xs border-t-4 border-t-[#43B692]">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-full bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <span className="inline-flex items-center gap-0.5 text-xs font-bold text-[#07765A]">
                  <ArrowUpRight className="w-3.5 h-3.5" /> Live
                </span>
              </div>
              <p className="text-3xl font-bold text-[#06312d]">
                {stats.subscribersCount}
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-600 mt-1">
                NEWSLETTER SUBSCRIBERS
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-[#E6D8C3] p-6 shadow-2xs border-t-4 border-t-amber-400">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-full bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white flex items-center justify-center">
                  <Calendar className="w-5 h-5" />
                </div>
                <span className="inline-flex items-center gap-0.5 text-xs font-bold text-amber-700">
                  {stats.pendingApplicationsCount} pending
                </span>
              </div>
              <p className="text-3xl font-bold text-[#06312d]">
                {stats.unreadMessages}
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-600 mt-1">
                UNREAD MESSAGES
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-[#E6D8C3] p-6 shadow-2xs border-t-4 border-t-[#06312d]">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-full bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white flex items-center justify-center">
                  <Banknote className="w-5 h-5" />
                </div>
                <span className="inline-flex items-center gap-0.5 text-xs font-bold text-[#07765A]">
                  <ArrowUpRight className="w-3.5 h-3.5" /> Live
                </span>
              </div>
              <p className="text-3xl font-bold text-[#06312d]">
                {stats.publishedBlogs}
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-600 mt-1">
                PUBLISHED BLOGS
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E6D8C3] p-6 shadow-2xs">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                <h2 className="text-base font-bold text-[#06312d]">
                  Pending Therapist Applications
                </h2>
              </div>

              <span className="bg-amber-50 text-amber-700 text-xs font-semibold px-3.5 py-1.5 rounded-full">
                {pendingApplications.length} awaiting review
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#F5EBDD] text-[#06312d]">
                  <tr className="border-b border-[#E6D8C3] text-[11px] font-bold uppercase tracking-wider text-[#06312d]">
                    <th className="py-3 pr-4">NAME</th>
                    <th className="py-3 px-4">SPECIALTY</th>
                    <th className="py-3 px-4">SUBMITTED</th>
                    <th className="py-3 px-4">LANGUAGES</th>
                    <th className="py-3 pl-4">ACTION</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6D8C3]/60 text-sm">
                  {pendingApplications.length > 0 ? (
                    pendingApplications.map((app) => (
                      <tr key={app._id} className="hover:bg-[#FFF9F0] transition">
                        <td className="py-3.5 pr-4">
                          <div className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-lg bg-[#07765A] text-white text-xs font-bold flex items-center justify-center shrink-0">
                              {getInitials(app.fullName)}
                            </span>
                            <span className="font-semibold text-[#06312d]">
                              {app.fullName}
                            </span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="bg-[#F5EBDD] text-[#06312d] text-xs font-medium px-3 py-1 rounded-full">
                            {app.specialty}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-gray-600">
                          {formatDate(app.createdAt)}
                        </td>
                        <td className="py-3.5 px-4 text-gray-600">
                          {(app.languagesSpoken || []).join(', ') || 'English'}
                        </td>
                        <td className="py-3.5 pl-4">
                          <button
                            type="button"
                            onClick={() => setSelectedApplicant(app)}
                            className="inline-flex items-center gap-1.5 bg-[#F5EBDD] border border-[#E6D8C3] hover:bg-[#ebd9c3] text-[#06312d] text-xs font-semibold px-4 py-1.5 rounded-full transition cursor-pointer"
                          >
                            <span>Review</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="5"
                        className="py-8 text-center text-sm text-gray-600"
                      >
                        No pending therapist applications right now.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E6D8C3] p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#07765A]"></span>
              <h2 className="text-base font-bold text-[#06312d]">
                Quick Access
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/admin/therapists"
                className="inline-flex items-center gap-1.5 bg-[#F5EBDD] hover:bg-[#ebd9c3] text-[#06312d] border border-[#E6D8C3] text-xs font-semibold px-4 py-2 rounded-full transition"
              >
                <span>Manage Therapists</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/admin/blogs"
                className="inline-flex items-center gap-1.5 bg-[#F5EBDD] hover:bg-[#ebd9c3] text-[#06312d] border border-[#E6D8C3] text-xs font-semibold px-4 py-2 rounded-full transition"
              >
                <span>Manage Blogs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/admin/messages"
                className="inline-flex items-center gap-1.5 bg-[#F5EBDD] hover:bg-[#ebd9c3] text-[#06312d] border border-[#E6D8C3] text-xs font-semibold px-4 py-2 rounded-full transition"
              >
                <span>Support Inbox</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </>
      )}

      {selectedApplicant && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-[#FFF9F0] border border-[#E6D8C3] rounded-2xl max-w-md w-full p-6 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-[#E6D8C3] pb-3">
              <h3 className="text-lg font-bold text-[#06312d]">
                Review Application
              </h3>
              <button
                type="button"
                onClick={() => setSelectedApplicant(null)}
                className="text-gray-600 hover:text-[#06312d] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs text-gray-600">Full Name</p>
                <p className="font-bold text-[#06312d]">
                  {selectedApplicant.fullName}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Credentials</p>
                <p className="font-medium text-gray-700">
                  {selectedApplicant.licenseOrCertificate}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Specialty & Languages</p>
                <p className="font-medium text-gray-700">
                  {selectedApplicant.specialty} •{' '}
                  {(selectedApplicant.languagesSpoken || []).join(', ') ||
                    'English'}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Bio</p>
                <p className="text-gray-600 leading-relaxed">
                  {selectedApplicant.bio}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                disabled={actionLoading}
                onClick={() =>
                  handleApprove(selectedApplicant._id, selectedApplicant.fullName)
                }
                className="flex-1 bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] hover:opacity-95 disabled:opacity-60 text-white text-xs font-semibold py-2.5 rounded-full flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Approve Therapist</span>
              </button>

              <button
                type="button"
                disabled={actionLoading}
                onClick={() =>
                  handleDecline(selectedApplicant._id, selectedApplicant.fullName)
                }
                className="flex-1 bg-rose-50 hover:bg-rose-100 disabled:opacity-60 text-rose-700 border border-rose-200 text-xs font-semibold py-2.5 rounded-full flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <XCircle className="w-4 h-4" />
                <span>Decline</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}