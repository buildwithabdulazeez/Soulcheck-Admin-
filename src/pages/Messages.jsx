// import React, { useState, useRef } from 'react'
// import {
//   Search,
//   Send,
//   CheckCheck,
//   Mail,
//   Camera,
//   Paperclip,
//   FileText,
//   X,
// } from 'lucide-react'

// export default function Messages() {
//   const [activeTab, setActiveTab] = useState('Unread')
//   const [searchQuery, setSearchQuery] = useState('')
//   const [replyText, setReplyText] = useState('')
//   const [selectedAttachment, setSelectedAttachment] = useState(null)

//   const photoInputRef = useRef(null)
//   const fileInputRef = useRef(null)

//   const [threads, setThreads] = useState([
//     {
//       id: 1,
//       initials: 'TA',
//       color: 'bg-[#06312d]',
//       senderName: 'Tolu Adeyemi',
//       senderEmail: 'tolu.adeyemi@gmail.com',
//       subject: 'Issue with booking confirmation',
//       tag: 'Booking',
//       time: '10:24 AM',
//       status: 'Unread',
//       messages: [
//         {
//           id: 1,
//           fromAdmin: false,
//           text: 'Hi, I booked a session with Dr. Aisha for today at 10am but haven’t received any confirmation email. Is everything okay with my booking?',
//           time: '10:24 AM',
//         },
//         {
//           id: 2,
//           fromAdmin: true,
//           text: 'Hi Tolu! I can see your booking is confirmed in our system. The confirmation email may have gone to your spam folder. Could you check there? I’ll also resend it now.',
//           time: '10:30 AM',
//           isRead: true,
//         },
//         {
//           id: 3,
//           fromAdmin: false,
//           text: 'Found it in spam — thank you so much! One more thing, can I reschedule to 2pm instead?',
//           time: '10:33 AM',
//         },
//       ],
//     },
//     {
//       id: 2,
//       initials: 'AB',
//       color: 'bg-[#07765A]',
//       senderName: 'Dr. Aisha Bello',
//       senderEmail: 'aisha.bello@soulcheck.ng',
//       subject: 'Payout schedule inquiry',
//       tag: 'Payment',
//       time: '9:52 AM',
//       status: 'Unread',
//       messages: [
//         {
//           id: 1,
//           fromAdmin: false,
//           text: 'Good morning Admin, please let me know when this week’s therapist payouts will be processed.',
//           time: '9:52 AM',
//         },
//       ],
//     },
//     {
//       id: 3,
//       initials: 'KL',
//       color: 'bg-amber-600',
//       senderName: 'Kemi Lawal',
//       senderEmail: 'kemi.lawal@yahoo.com',
//       subject: 'Question before booking a session',
//       tag: 'General',
//       time: 'Yesterday',
//       status: 'Open',
//       messages: [
//         {
//           id: 1,
//           fromAdmin: false,
//           text: 'Hello, do I need to download Zoom before booking a video therapy session on SoulCheck?',
//           time: 'Yesterday',
//         },
//       ],
//     },
//     {
//       id: 4,
//       initials: 'AO',
//       color: 'bg-gray-700',
//       senderName: 'Amaka Obi',
//       senderEmail: 'amaka.obi@gmail.com',
//       subject: 'Thank you!',
//       tag: 'Resolved',
//       time: 'Nov 18',
//       status: 'Resolved',
//       messages: [
//         {
//           id: 1,
//           fromAdmin: false,
//           text: 'The platform has been such a lifesaver. Dr. Kolade is amazing!',
//           time: 'Nov 18',
//         },
//       ],
//     },
//   ])

//   const [selectedId, setSelectedId] = useState(1)

//   const selectedThread =
//     threads.find((t) => t.id === selectedId) || threads[0]

//   const handleFileSelect = (e, type) => {
//     const file = e.target.files?.[0]
//     if (!file) return

//     const previewUrl = type === 'image' ? URL.createObjectURL(file) : null

//     setSelectedAttachment({
//       type,
//       name: file.name,
//       size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
//       url: previewUrl,
//     })
//     e.target.value = ''
//   }

//   const handleSendReply = (e) => {
//     e.preventDefault()
//     if (!replyText.trim() && !selectedAttachment) return

//     const newReply = {
//       id: Date.now(),
//       fromAdmin: true,
//       text: replyText.trim(),
//       attachment: selectedAttachment,
//       time: 'Just now',
//       isRead: false,
//     }

//     setThreads(
//       threads.map((t) =>
//         t.id === selectedThread.id
//           ? {
//               ...t,
//               status: 'Open',
//               messages: [...t.messages, newReply],
//             }
//           : t
//       )
//     )
//     setReplyText('')
//     setSelectedAttachment(null)
//   }

//   const markAsResolved = () => {
//     setThreads(
//       threads.map((t) =>
//         t.id === selectedThread.id ? { ...t, status: 'Resolved' } : t
//       )
//     )
//   }

//   const filteredThreads = threads.filter((t) => {
//     const matchesTab = activeTab === 'All' || t.status === activeTab
//     const matchesSearch =
//       t.senderName.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       t.subject.toLowerCase().includes(searchQuery.toLowerCase())
//     return matchesTab && matchesSearch
//   })

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl sm:text-3xl font-bold text-[#06312d]">
//             Messages
//           </h1>
//           <p className="text-xs sm:text-sm text-gray-600 mt-1">
//             Support inbox: Contact form & chat widget inquiries (replies are sent directly to the visitor's email).
//           </p>
//         </div>

//         <div className="flex items-center gap-2">
//           {['Unread', 'Open', 'Resolved', 'All'].map((tab) => (
//             <button
//               key={tab}
//               type="button"
//               onClick={() => setActiveTab(tab)}
//               className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
//                 activeTab === tab
//                   ? 'bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white border-transparent'
//                   : 'bg-[#F5EBDD] text-[#06312d] border-[#E6D8C3] hover:bg-[#ebd9c3]'
//               }`}
//             >
//               {tab}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Two-Column Inbox Container (Creamy Background) */}
//       <div className="bg-white rounded-2xl border border-[#E6D8C3] overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[560px] shadow-2xs">
//         {/* Left Thread List */}
//         <div className="lg:col-span-5 bg-[#FFF9F0] border-b lg:border-b-0 lg:border-r border-[#E6D8C3] p-4 flex flex-col">
//           <div className="relative mb-4">
//             <Search className="w-4 h-4 text-gray-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
//             <input
//               type="text"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               placeholder="Search messages..."
//               className="w-full bg-[#F5EBDD] border border-[#E6D8C3] rounded-full pl-10 pr-4 py-2 text-xs text-[#06312d] placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#07765A]"
//             />
//           </div>

//           <div className="space-y-2 overflow-y-auto flex-1">
//             {filteredThreads.map((t) => (
//               <button
//                 key={t.id}
//                 type="button"
//                 onClick={() => setSelectedId(t.id)}
//                 className={`w-full text-left p-3.5 rounded-xl border transition cursor-pointer ${
//                   selectedThread.id === t.id
//                     ? 'bg-[#F5EBDD] border-[#07765A]/40'
//                     : 'bg-white border-[#E6D8C3] hover:bg-[#F5EBDD]/60'
//                 }`}
//               >
//                 <div className="flex items-start justify-between gap-2">
//                   <div className="flex items-center gap-3">
//                     <span
//                       className={`w-9 h-9 rounded-full ${t.color} text-white text-xs font-bold flex items-center justify-center shrink-0`}
//                     >
//                       {t.initials}
//                     </span>
//                     <div>
//                       <p className="text-sm font-bold text-[#06312d]">
//                         {t.senderName}
//                       </p>
//                       <p className="text-xs font-semibold text-gray-700">
//                         {t.subject}
//                       </p>
//                     </div>
//                   </div>
//                   <span className="text-[11px] text-gray-600 shrink-0">
//                     {t.time}
//                   </span>
//                 </div>

//                 <div className="mt-2.5 flex items-center justify-between pl-12">
//                   <span className="bg-white border border-[#E6D8C3] text-gray-600 text-[10px] font-semibold px-2.5 py-0.5 rounded-full">
//                     {t.tag}
//                   </span>
//                   <span className="text-[11px] font-medium text-[#07765A]">
//                     {t.status}
//                   </span>
//                 </div>
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Right Active Conversation (Creamy Chat Background) */}
//         <div className="lg:col-span-7 flex flex-col justify-between bg-[#FFF9F0]">
//           {/* Active Thread Top Bar */}
//           <div className="bg-[#F5EBDD] border-b border-[#E6D8C3] px-6 py-4 flex flex-wrap items-center justify-between gap-3">
//             <div className="flex items-center gap-3">
//               <span
//                 className={`w-10 h-10 rounded-full ${selectedThread.color} text-white text-xs font-bold flex items-center justify-center`}
//               >
//                 {selectedThread.initials}
//               </span>
//               <div>
//                 <p className="text-sm font-bold text-[#06312d]">
//                   {selectedThread.senderName}
//                 </p>
//                 <p className="text-xs text-gray-600 flex items-center gap-1">
//                   <Mail className="w-3 h-3" />
//                   <span>{selectedThread.senderEmail}</span>
//                 </p>
//               </div>
//             </div>

//             {selectedThread.status !== 'Resolved' && (
//               <button
//                 type="button"
//                 onClick={markAsResolved}
//                 className="inline-flex items-center gap-1.5 bg-white border border-[#E6D8C3] hover:bg-[#ebd9c3] text-[#06312d] text-xs font-semibold px-3.5 py-1.5 rounded-full transition cursor-pointer"
//               >
//                 <CheckCheck className="w-3.5 h-3.5" />
//                 <span>Mark Resolved</span>
//               </button>
//             )}
//           </div>

//           {/* Chat Bubbles */}
//           <div className="p-6 space-y-4 overflow-y-auto flex-1 max-h-[380px] bg-[#FFF9F0]">
//             {selectedThread.messages.map((msg) => (
//               <div
//                 key={msg.id}
//                 className={`flex flex-col max-w-md ${
//                   msg.fromAdmin ? 'ml-auto items-end' : 'mr-auto items-start'
//                 }`}
//               >
//                 <span className="text-[11px] font-semibold text-gray-600 mb-1">
//                   {msg.fromAdmin ? 'Admin' : selectedThread.senderName}
//                 </span>
//                 <div
//                   className={`rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed shadow-2xs space-y-2 ${
//                     msg.fromAdmin
//                       ? 'bg-[#E8F5EE] text-[#06312d] border border-[#07765A]/15'
//                       : 'bg-white border border-[#E6D8C3] text-gray-700'
//                   }`}
//                 >
//                   {msg.attachment && (
//                     <div>
//                       {msg.attachment.type === 'image' ? (
//                         <img
//                           src={msg.attachment.url}
//                           alt={msg.attachment.name}
//                           className="max-h-44 rounded-lg object-cover border border-[#07765A]/20"
//                         />
//                       ) : (
//                         <div className="flex items-center gap-2 bg-white/75 rounded-lg px-3 py-2 text-xs text-[#06312d]">
//                           <FileText className="w-4 h-4 text-[#07765A] shrink-0" />
//                           <div className="min-w-0">
//                             <p className="font-semibold truncate">
//                               {msg.attachment.name}
//                             </p>
//                             <p className="text-[10px] text-gray-600">
//                               {msg.attachment.size}
//                             </p>
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   )}

//                   {msg.text && <p>{msg.text}</p>}

//                   {msg.fromAdmin ? (
//                     <div className="flex items-center justify-end gap-1.5 pt-0.5 text-[10px]">
//                       <span className="opacity-70">{msg.time}</span>
//                       <CheckCheck
//                         className={`w-3.5 h-3.5 ${
//                           msg.isRead ? 'text-[#07765A]' : 'text-gray-600'
//                         }`}
//                       />
//                     </div>
//                   ) : (
//                     <p className="text-[10px] opacity-70 mt-1.5 text-right">
//                       {msg.time}
//                     </p>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Reply Input Bar with Photo & File Upload */}
//           <div className="bg-[#F5EBDD] border-t border-[#E6D8C3] p-4">
//             {selectedAttachment && (
//               <div className="mb-2.5 inline-flex items-center gap-2.5 bg-white border border-[#E6D8C3] rounded-xl px-3 py-2 text-xs shadow-2xs">
//                 {selectedAttachment.type === 'image' ? (
//                   <img
//                     src={selectedAttachment.url}
//                     alt={selectedAttachment.name}
//                     className="w-9 h-9 rounded-md object-cover"
//                   />
//                 ) : (
//                   <div className="w-9 h-9 rounded-md bg-[#E8F5EE] text-[#07765A] flex items-center justify-center">
//                     <FileText className="w-4 h-4" />
//                   </div>
//                 )}
//                 <div className="max-w-[200px]">
//                   <p className="font-semibold text-[#06312d] truncate">
//                     {selectedAttachment.name}
//                   </p>
//                   <p className="text-[10px] text-gray-600">
//                     {selectedAttachment.size}
//                   </p>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => setSelectedAttachment(null)}
//                   className="text-gray-600 hover:text-rose-700 cursor-pointer"
//                   aria-label="Remove attachment"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             )}

//             <form
//               onSubmit={handleSendReply}
//               className="flex items-center gap-2.5"
//             >
//               <input
//                 ref={photoInputRef}
//                 type="file"
//                 accept="image/*"
//                 onChange={(e) => handleFileSelect(e, 'image')}
//                 className="hidden"
//               />
//               <input
//                 ref={fileInputRef}
//                 type="file"
//                 accept=".pdf,.doc,.docx,.xls,.xlsx,.txt,.zip"
//                 onChange={(e) => handleFileSelect(e, 'file')}
//                 className="hidden"
//               />

//               <div className="flex-1 bg-[#FFF9F0] border border-[#E6D8C3] rounded-full px-4 py-2.5 flex items-center gap-2.5 focus-within:ring-2 focus-within:ring-[#07765A]">
//                 <button
//                   type="button"
//                   onClick={() => photoInputRef.current?.click()}
//                   title="Attach photo"
//                   aria-label="Attach photo"
//                   className="text-gray-600 hover:text-[#07765A] transition cursor-pointer shrink-0"
//                 >
//                   <Camera className="w-4 h-4" />
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => fileInputRef.current?.click()}
//                   title="Attach file"
//                   aria-label="Attach file"
//                   className="text-gray-600 hover:text-[#07765A] transition cursor-pointer shrink-0"
//                 >
//                   <Paperclip className="w-4 h-4" />
//                 </button>

//                 <input
//                   type="text"
//                   value={replyText}
//                   onChange={(e) => setReplyText(e.target.value)}
//                   placeholder={`Reply to ${selectedThread.senderEmail}...`}
//                   className="flex-1 bg-transparent text-sm text-[#06312d] focus:outline-none"
//                 />
//               </div>

//               <button
//                 type="submit"
//                 className="w-10 h-10 rounded-full bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] hover:opacity-95 text-white flex items-center justify-center transition shrink-0 cursor-pointer"
//                 aria-label="Send email reply"
//               >
//                 <Send className="w-4 h-4" />
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }
import React, { useState, useEffect, useRef } from 'react'
import {
  Search,
  Send,
  CheckCheck,
  Mail,
  Camera,
  Paperclip,
  FileText,
  X,
} from 'lucide-react'
import { getMessages, replyMessage, resolveMessage } from '../data/api'

const getInitials = (name = '') => {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
  return initials || 'U'
}

const formatTime = (dateStr) => {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function Messages() {
  const [activeTab, setActiveTab] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [replyText, setReplyText] = useState('')
  const [selectedAttachment, setSelectedAttachment] = useState(null)

  const [threads, setThreads] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const photoInputRef = useRef(null)
  const fileInputRef = useRef(null)

  const loadMessages = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await getMessages(activeTab)
      const list = res.data?.messages || []
      setThreads(list)
      if (list.length > 0 && !list.some((t) => t._id === selectedId)) {
        setSelectedId(list[0]._id)
      }
    } catch (err) {
      setError('Failed to load messages. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMessages()
  }, [activeTab])

  const selectedThread =
    threads.find((t) => t._id === selectedId) || threads[0] || null

  const handleFileSelect = (e, type) => {
    const file = e.target.files?.[0]
    if (!file) return

    const previewUrl = type === 'image' ? URL.createObjectURL(file) : null

    setSelectedAttachment({
      type,
      name: file.name,
      size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
      url: previewUrl,
    })
    e.target.value = ''
  }

  const handleSendReply = async (e) => {
    e.preventDefault()
    if (!selectedThread || (!replyText.trim() && !selectedAttachment)) return

    try {
      const res = await replyMessage(selectedThread._id, {
        text: replyText.trim(),
        attachmentUrl: selectedAttachment?.url || '',
        attachmentName: selectedAttachment?.name || '',
      })
      const updatedThread = res.data?.thread
      if (updatedThread) {
        setThreads((prev) =>
          prev.map((t) => (t._id === updatedThread._id ? updatedThread : t))
        )
      }
      setReplyText('')
      setSelectedAttachment(null)
    } catch (err) {
      alert(err.response?.data?.message || 'Unable to send reply.')
    }
  }

  const markAsResolved = async () => {
    if (!selectedThread) return
    try {
      const res = await resolveMessage(selectedThread._id)
      const updatedThread = res.data?.thread
      if (updatedThread) {
        setThreads((prev) =>
          prev.map((t) => (t._id === updatedThread._id ? updatedThread : t))
        )
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Unable to resolve conversation.')
    }
  }

  const filteredThreads = threads.filter((t) => {
    const matchesSearch =
      (t.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (t.subject || '').toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSearch
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#06312d]">
            Messages
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Support inbox: Contact form & chat widget inquiries (replies are sent directly to the visitor's email).
          </p>
        </div>

        <div className="flex items-center gap-2">
          {['Unread', 'Open', 'Resolved', 'All'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                activeTab === tab
                  ? 'bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white border-transparent'
                  : 'bg-[#F5EBDD] text-[#06312d] border-[#E6D8C3] hover:bg-[#ebd9c3]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-medium text-rose-700">
          {error}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-[#E6D8C3] overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[560px] shadow-2xs">
        <div className="lg:col-span-5 bg-[#FFF9F0] border-b lg:border-b-0 lg:border-r border-[#E6D8C3] p-4 flex flex-col">
          <div className="relative mb-4">
            <Search className="w-4 h-4 text-gray-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search messages..."
              className="w-full bg-[#F5EBDD] border border-[#E6D8C3] rounded-full pl-10 pr-4 py-2 text-xs text-[#06312d] placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#07765A]"
            />
          </div>

          <div className="space-y-2 overflow-y-auto flex-1">
            {loading ? (
              <p className="text-center text-xs text-gray-600 py-8">
                Loading...
              </p>
            ) : filteredThreads.length > 0 ? (
              filteredThreads.map((t) => (
                <button
                  key={t._id}
                  type="button"
                  onClick={() => setSelectedId(t._id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition cursor-pointer ${
                    selectedThread?._id === t._id
                      ? 'bg-[#F5EBDD] border-[#07765A]/40'
                      : 'bg-white border-[#E6D8C3] hover:bg-[#F5EBDD]/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-full bg-[#07765A] text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {getInitials(t.name)}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#06312d]">
                          {t.name}
                        </p>
                        <p className="text-xs font-semibold text-gray-700">
                          {t.subject}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] text-gray-600 shrink-0">
                      {formatTime(t.createdAt)}
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between pl-12">
                    <span className="bg-white border border-[#E6D8C3] text-gray-600 text-[10px] font-semibold px-2.5 py-0.5 rounded-full">
                      Inquiry
                    </span>
                    <span className="text-[11px] font-medium text-[#07765A]">
                      {t.status}
                    </span>
                  </div>
                </button>
              ))
            ) : (
              <p className="text-center text-xs text-gray-600 py-8">
                No messages found.
              </p>
            )}
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between bg-[#FFF9F0]">
          {selectedThread ? (
            <>
              <div className="bg-[#F5EBDD] border-b border-[#E6D8C3] px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#07765A] text-white text-xs font-bold flex items-center justify-center">
                    {getInitials(selectedThread.name)}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#06312d]">
                      {selectedThread.name}
                    </p>
                    <p className="text-xs text-gray-600 flex items-center gap-1">
                      <Mail className="w-3 h-3" />
                      <span>{selectedThread.contact}</span>
                    </p>
                  </div>
                </div>

                {selectedThread.status !== 'RESOLVED' && (
                  <button
                    type="button"
                    onClick={markAsResolved}
                    className="inline-flex items-center gap-1.5 bg-white border border-[#E6D8C3] hover:bg-[#ebd9c3] text-[#06312d] text-xs font-semibold px-3.5 py-1.5 rounded-full transition cursor-pointer"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    <span>Mark Resolved</span>
                  </button>
                )}
              </div>

              <div className="p-6 space-y-4 overflow-y-auto flex-1 max-h-[380px] bg-[#FFF9F0]">
                <div className="flex flex-col max-w-md mr-auto items-start">
                  <span className="text-[11px] font-semibold text-gray-600 mb-1">
                    {selectedThread.name}
                  </span>
                  <div className="rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed shadow-2xs bg-white border border-[#E6D8C3] text-gray-700">
                    <p>{selectedThread.message}</p>
                    <p className="text-[10px] opacity-70 mt-1.5 text-right">
                      {formatTime(selectedThread.createdAt)}
                    </p>
                  </div>
                </div>

                {(selectedThread.replies || []).map((msg) => (
                  <div
                    key={msg._id}
                    className={`flex flex-col max-w-md ${
                      msg.fromAdmin ? 'ml-auto items-end' : 'mr-auto items-start'
                    }`}
                  >
                    <span className="text-[11px] font-semibold text-gray-600 mb-1">
                      {msg.fromAdmin ? 'Admin' : selectedThread.name}
                    </span>
                    <div
                      className={`rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed shadow-2xs space-y-2 ${
                        msg.fromAdmin
                          ? 'bg-[#E8F5EE] text-[#06312d] border border-[#07765A]/15'
                          : 'bg-white border border-[#E6D8C3] text-gray-700'
                      }`}
                    >
                      {msg.attachmentName && (
                        <div className="flex items-center gap-2 bg-white/75 rounded-lg px-3 py-2 text-xs text-[#06312d]">
                          <FileText className="w-4 h-4 text-[#07765A] shrink-0" />
                          <p className="font-semibold truncate">
                            {msg.attachmentName}
                          </p>
                        </div>
                      )}

                      {msg.text && <p>{msg.text}</p>}

                      <div className="flex items-center justify-end gap-1.5 pt-0.5 text-[10px]">
                        <span className="opacity-70">
                          {formatTime(msg.sentAt)}
                        </span>
                        {msg.fromAdmin && (
                          <CheckCheck className="w-3.5 h-3.5 text-[#07765A]" />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-[#F5EBDD] border-t border-[#E6D8C3] p-4">
                {selectedAttachment && (
                  <div className="mb-2.5 inline-flex items-center gap-2.5 bg-white border border-[#E6D8C3] rounded-xl px-3 py-2 text-xs shadow-2xs">
                    {selectedAttachment.type === 'image' ? (
                      <img
                        src={selectedAttachment.url}
                        alt={selectedAttachment.name}
                        className="w-9 h-9 rounded-md object-cover"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-md bg-[#E8F5EE] text-[#07765A] flex items-center justify-center">
                        <FileText className="w-4 h-4" />
                      </div>
                    )}
                    <div className="max-w-[200px]">
                      <p className="font-semibold text-[#06312d] truncate">
                        {selectedAttachment.name}
                      </p>
                      <p className="text-[10px] text-gray-600">
                        {selectedAttachment.size}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedAttachment(null)}
                      className="text-gray-600 hover:text-rose-700 cursor-pointer"
                      aria-label="Remove attachment"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <form
                  onSubmit={handleSendReply}
                  className="flex items-center gap-2.5"
                >
                  <input
                    ref={photoInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileSelect(e, 'image')}
                    className="hidden"
                  />
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.txt,.zip"
                    onChange={(e) => handleFileSelect(e, 'file')}
                    className="hidden"
                  />

                  <div className="flex-1 bg-[#FFF9F0] border border-[#E6D8C3] rounded-full px-4 py-2.5 flex items-center gap-2.5 focus-within:ring-2 focus-within:ring-[#07765A]">
                    <button
                      type="button"
                      onClick={() => photoInputRef.current?.click()}
                      title="Attach photo"
                      aria-label="Attach photo"
                      className="text-gray-600 hover:text-[#07765A] transition cursor-pointer shrink-0"
                    >
                      <Camera className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      title="Attach file"
                      aria-label="Attach file"
                      className="text-gray-600 hover:text-[#07765A] transition cursor-pointer shrink-0"
                    >
                      <Paperclip className="w-4 h-4" />
                    </button>

                    <input
                      type="text"
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder={`Reply to ${selectedThread.contact}...`}
                      className="flex-1 bg-transparent text-sm text-[#06312d] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-10 h-10 rounded-full bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] hover:opacity-95 text-white flex items-center justify-center transition shrink-0 cursor-pointer"
                    aria-label="Send email reply"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-sm text-gray-600 p-8">
              Select a conversation to view messages.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}