// import React, { useState } from 'react'
// import { Plus, Search, Pencil, Trash2, X, FileText } from 'lucide-react'

// const formatDisplayDate = (isoDate) => {
//   if (!isoDate) return ''
//   const [year, month, day] = isoDate.split('-').map(Number)
//   const dateObj = new Date(year, month - 1, day)
//   return dateObj.toLocaleDateString('en-US', {
//     month: 'short',
//     day: 'numeric',
//     year: 'numeric',
//   })
// }

// export default function Blogs() {
//   const [searchQuery, setSearchQuery] = useState('')
//   const [isModalOpen, setIsModalOpen] = useState(false)
//   const [editingPost, setEditingPost] = useState(null)

//   const [posts, setPosts] = useState([
//     {
//       id: 1,
//       title: '5 Signs You Might Need a Soul Buddy to Talk To',
//       category: 'Mental Wellness',
//       author: 'Dr. Aisha Bello',
//       date: '2026-11-20',
//       status: 'Published',
//       excerpt: 'Recognizing emotional burnout early makes recovery easier and healthier.',
//     },
//     {
//       id: 2,
//       title: 'How Online Therapy Works in Nigeria: What to Expect',
//       category: 'Therapy Guide',
//       author: 'SoulCheck Editorial',
//       date: '2026-11-15',
//       status: 'Published',
//       excerpt: 'Everything you need to know before your first confidential video or phone session.',
//     },
//     {
//       id: 3,
//       title: 'Managing Workplace Stress & Anxiety in Lagos',
//       category: 'Stress & Anxiety',
//       author: 'Dr. Sarah Okoro',
//       date: '2026-11-10',
//       status: 'Draft',
//       excerpt: 'Practical daily habits to protect your peace of mind in a fast-paced city.',
//     },
//   ])

//   const [title, setTitle] = useState('')
//   const [category, setCategory] = useState('Mental Wellness')
//   const [author, setAuthor] = useState('SoulCheck Editorial')
//   const [date, setDate] = useState('2026-11-24')
//   const [status, setStatus] = useState('Published')
//   const [excerpt, setExcerpt] = useState('')

//   const openNewPostModal = () => {
//     setEditingPost(null)
//     setTitle('')
//     setCategory('Mental Wellness')
//     setAuthor('SoulCheck Editorial')
//     setDate('2026-11-24')
//     setStatus('Published')
//     setExcerpt('')
//     setIsModalOpen(true)
//   }

//   const openEditModal = (post) => {
//     setEditingPost(post)
//     setTitle(post.title)
//     setCategory(post.category)
//     setAuthor(post.author)
//     setDate(post.date)
//     setStatus(post.status)
//     setExcerpt(post.excerpt)
//     setIsModalOpen(true)
//   }

//   const handleSavePost = (e) => {
//     e.preventDefault()

//     if (editingPost) {
//       setPosts(
//         posts.map((p) =>
//           p.id === editingPost.id
//             ? { ...p, title, category, author, date, status, excerpt }
//             : p
//         )
//       )
//     } else {
//       const newPost = {
//         id: Date.now(),
//         title,
//         category,
//         author,
//         date,
//         status,
//         excerpt,
//       }
//       setPosts([newPost, ...posts])
//     }

//     setIsModalOpen(false)
//   }

//   const handleDeletePost = (id) => {
//     if (window.confirm('Delete this blog article?')) {
//       setPosts(posts.filter((p) => p.id !== id))
//     }
//   }

//   const filteredPosts = posts.filter(
//     (p) =>
//       p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       p.category.toLowerCase().includes(searchQuery.toLowerCase())
//   )

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl sm:text-3xl font-bold text-[#06312d]">
//             Blog Articles
//           </h1>
//           <p className="text-xs sm:text-sm text-gray-600 mt-1">
//             Create, edit, and publish mental wellness articles for SoulCheck.ng.
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={openNewPostModal}
//           className="inline-flex items-center gap-2 bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] hover:opacity-95 text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-full shadow-xs transition cursor-pointer w-fit"
//         >
//           <Plus className="w-4 h-4" />
//           <span>New Article</span>
//         </button>
//       </div>

//       {/* Search Bar */}
//       <div className="relative max-w-md">
//         <Search className="w-4 h-4 text-gray-600 absolute left-4 top-1/2 -translate-y-1/2" />
//         <input
//           type="text"
//           value={searchQuery}
//           onChange={(e) => setSearchQuery(e.target.value)}
//           placeholder="Search blog articles..."
//           className="w-full bg-[#F5EBDD] border border-[#E6D8C3] rounded-full pl-11 pr-4 py-2.5 text-sm text-[#06312d] placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#07765A]"
//         />
//       </div>

//       {/* Blog Articles Table */}
//       <div className="bg-white rounded-2xl border border-[#E6D8C3] p-6 shadow-2xs">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead className="bg-[#F5EBDD] text-[#06312d]">
//               <tr className="border-b border-[#E6D8C3] text-[11px] font-bold uppercase tracking-wider text-[#06312d]">
//                 <th className="py-3 pr-4">TITLE</th>
//                 <th className="py-3 px-4">CATEGORY</th>
//                 <th className="py-3 px-4">AUTHOR</th>
//                 <th className="py-3 px-4">PUBLISHED DATE</th>
//                 <th className="py-3 px-4">STATUS</th>
//                 <th className="py-3 pl-4 text-right">ACTIONS</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-[#E6D8C3]/60 text-sm">
//               {filteredPosts.map((post) => (
//                 <tr key={post.id} className="hover:bg-[#FFF9F0] transition">
//                   <td className="py-4 pr-4">
//                     <div className="flex items-start gap-3">
//                       <div className="w-9 h-9 rounded-lg bg-[#E8F5EE] text-[#07765A] flex items-center justify-center shrink-0 mt-0.5">
//                         <FileText className="w-4 h-4" />
//                       </div>
//                       <div>
//                         <p className="font-semibold text-[#06312d]">{post.title}</p>
//                         <p className="text-xs text-gray-600 line-clamp-1 mt-0.5">
//                           {post.excerpt}
//                         </p>
//                       </div>
//                     </div>
//                   </td>
//                   <td className="py-4 px-4">
//                     <span className="bg-[#F5EBDD] text-[#06312d] text-xs font-medium px-3 py-1 rounded-full">
//                       {post.category}
//                     </span>
//                   </td>
//                   <td className="py-4 px-4 text-gray-600">{post.author}</td>
//                   <td className="py-4 px-4 text-gray-600">
//                     {formatDisplayDate(post.date)}
//                   </td>
//                   <td className="py-4 px-4">
//                     {post.status === 'Published' ? (
//                       <span className="inline-flex items-center gap-1.5 bg-[#E8F5EE] text-[#07765A] text-xs font-semibold px-3 py-1 rounded-full">
//                         <span className="w-1.5 h-1.5 rounded-full bg-[#07765A]"></span>
//                         Published
//                       </span>
//                     ) : (
//                       <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full">
//                         <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
//                         Draft
//                       </span>
//                     )}
//                   </td>
//                   <td className="py-4 pl-4 text-right">
//                     <div className="inline-flex items-center gap-2">
//                       <button
//                         type="button"
//                         onClick={() => openEditModal(post)}
//                         className="p-1.5 text-gray-600 hover:text-[#07765A] cursor-pointer"
//                         title="Edit article"
//                       >
//                         <Pencil className="w-4 h-4" />
//                       </button>
//                       <button
//                         type="button"
//                         onClick={() => handleDeletePost(post.id)}
//                         className="p-1.5 text-gray-600 hover:text-rose-700 cursor-pointer"
//                         title="Delete article"
//                       >
//                         <Trash2 className="w-4 h-4" />
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Add / Edit Blog Pop-up Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
//           <div className="bg-[#FFF9F0] border border-[#E6D8C3] rounded-2xl max-w-lg w-full p-6 shadow-xl">
//             <div className="flex items-center justify-between border-b border-[#E6D8C3] pb-4 mb-5">
//               <h3 className="text-lg font-bold text-[#06312d]">
//                 {editingPost ? 'Edit Blog Article' : 'Create New Article'}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setIsModalOpen(false)}
//                 className="text-gray-600 hover:text-[#06312d] cursor-pointer"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSavePost} className="space-y-4 text-sm">
//               <div>
//                 <label className="block text-xs font-semibold text-[#06312d] mb-1.5">
//                   Article Title
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={title}
//                   onChange={(e) => setTitle(e.target.value)}
//                   placeholder="Enter article headline..."
//                   className="w-full bg-white border border-[#E6D8C3] text-[#06312d] rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#07765A]"
//                 />
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-xs font-semibold text-[#06312d] mb-1.5">
//                     Category
//                   </label>
//                   <select
//                     value={category}
//                     onChange={(e) => setCategory(e.target.value)}
//                     className="w-full bg-white border border-[#E6D8C3] text-[#06312d] rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#07765A]"
//                   >
//                     <option value="Mental Wellness">Mental Wellness</option>
//                     <option value="Therapy Guide">Therapy Guide</option>
//                     <option value="Stress & Anxiety">Stress & Anxiety</option>
//                     <option value="Relationships">Relationships</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold text-[#06312d] mb-1.5">
//                     Status
//                   </label>
//                   <select
//                     value={status}
//                     onChange={(e) => setStatus(e.target.value)}
//                     className="w-full bg-white border border-[#E6D8C3] text-[#06312d] rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#07765A]"
//                   >
//                     <option value="Published">Published</option>
//                     <option value="Draft">Draft</option>
//                   </select>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-xs font-semibold text-[#06312d] mb-1.5">
//                     Author
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={author}
//                     onChange={(e) => setAuthor(e.target.value)}
//                     className="w-full bg-white border border-[#E6D8C3] text-[#06312d] rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#07765A]"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold text-[#06312d] mb-1.5">
//                     Publish Date
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={date}
//                     onChange={(e) => setDate(e.target.value)}
//                     className="w-full bg-white border border-[#E6D8C3] text-[#06312d] rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#07765A]"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-[#06312d] mb-1.5">
//                   Article Content / Summary
//                 </label>
//                 <textarea
//                   rows="4"
//                   required
//                   value={excerpt}
//                   onChange={(e) => setExcerpt(e.target.value)}
//                   placeholder="Write your article content here..."
//                   className="w-full bg-white border border-[#E6D8C3] text-[#06312d] rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#07765A]"
//                 ></textarea>
//               </div>

//               <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#E6D8C3]">
//                 <button
//                   type="button"
//                   onClick={() => setIsModalOpen(false)}
//                   className="px-5 py-2.5 rounded-full bg-[#F5EBDD] hover:bg-[#ebd9c3] border border-[#E6D8C3] text-xs font-semibold text-[#06312d] cursor-pointer"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-6 py-2.5 rounded-full bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] hover:opacity-95 text-white text-xs font-semibold cursor-pointer"
//                 >
//                   {editingPost ? 'Update Article' : 'Publish Article'}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }
import React, { useState, useEffect } from 'react'
import { Plus, Search, Pencil, Trash2, X, FileText } from 'lucide-react'
import { getBlogs, createBlog, updateBlog, deleteBlog } from '../data/api'

const formatDisplayDate = (isoDate) => {
  if (!isoDate) return ''
  const [year, month, day] = isoDate.split('-').map(Number)
  if (!year || !month || !day) return isoDate
  const dateObj = new Date(year, month - 1, day)
  return dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function Blogs() {
  const [searchQuery, setSearchQuery] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingPost, setEditingPost] = useState(null)

  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Mental Wellness')
  const [author, setAuthor] = useState('SoulCheck Editorial')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [status, setStatus] = useState('Published')
  const [coverImage, setCoverImage] = useState('')
  const [excerpt, setExcerpt] = useState('')

  const loadBlogs = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await getBlogs()
      setPosts(res.data?.blogs || [])
    } catch (err) {
      setError('Failed to load blog articles. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadBlogs()
  }, [])

  const openNewPostModal = () => {
    setEditingPost(null)
    setTitle('')
    setCategory('Mental Wellness')
    setAuthor('SoulCheck Editorial')
    setDate(new Date().toISOString().split('T')[0])
    setStatus('Published')
    setCoverImage('')
    setExcerpt('')
    setIsModalOpen(true)
  }

  const openEditModal = (post) => {
    setEditingPost(post)
    setTitle(post.title)
    setCategory(post.category)
    setAuthor(post.author)
    setDate(post.publishDate || '')
    setStatus(post.status)
    setCoverImage(post.coverImage || '')
    setExcerpt(post.excerpt || post.content || '')
    setIsModalOpen(true)
  }

  const handleSavePost = async (e) => {
    e.preventDefault()

    const payload = {
      title,
      category,
      author,
      date,
      status,
      coverImage: coverImage.trim(),
      excerpt,
      content: excerpt,
    }

    try {
      if (editingPost) {
        await updateBlog(editingPost._id, payload)
      } else {
        await createBlog(payload)
      }
      setIsModalOpen(false)
      loadBlogs()
    } catch (err) {
      alert(err.response?.data?.message || 'Unable to save blog article.')
    }
  }

  const handleDeletePost = async (id) => {
    if (window.confirm('Delete this blog article?')) {
      try {
        await deleteBlog(id)
        loadBlogs()
      } catch (err) {
        alert(err.response?.data?.message || 'Unable to delete blog article.')
      }
    }
  }

  const filteredPosts = posts.filter(
    (p) =>
      (p.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.category || '').toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#06312d]">
            Blog Articles
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Create, edit, and publish mental wellness articles for SoulCheck.ng.
          </p>
        </div>

        <button
          type="button"
          onClick={openNewPostModal}
          className="inline-flex items-center gap-2 bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] hover:opacity-95 text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-full shadow-xs transition cursor-pointer w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>New Article</span>
        </button>
      </div>

      {error && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-medium text-rose-700">
          {error}
        </div>
      )}

      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-gray-600 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search blog articles..."
          className="w-full bg-[#F5EBDD] border border-[#E6D8C3] rounded-full pl-11 pr-4 py-2.5 text-sm text-[#06312d] placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#07765A]"
        />
      </div>

      <div className="bg-white rounded-2xl border border-[#E6D8C3] p-6 shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#F5EBDD] text-[#06312d]">
              <tr className="border-b border-[#E6D8C3] text-[11px] font-bold uppercase tracking-wider text-[#06312d]">
                <th className="py-3 pr-4">TITLE</th>
                <th className="py-3 px-4">CATEGORY</th>
                <th className="py-3 px-4">AUTHOR</th>
                <th className="py-3 px-4">PUBLISHED DATE</th>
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
              ) : filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <tr key={post._id} className="hover:bg-[#FFF9F0] transition">
                    <td className="py-4 pr-4">
                      <div className="flex items-start gap-3">
                        {post.coverImage ? (
                          <img
                            src={post.coverImage}
                            alt={post.title}
                            className="w-9 h-9 rounded-lg object-cover shrink-0 mt-0.5 border border-[#E6D8C3]"
                          />
                        ) : (
                          <div className="w-9 h-9 rounded-lg bg-[#E8F5EE] text-[#07765A] flex items-center justify-center shrink-0 mt-0.5">
                            <FileText className="w-4 h-4" />
                          </div>
                        )}
                        <div>
                          <p className="font-semibold text-[#06312d]">
                            {post.title}
                          </p>
                          <p className="text-xs text-gray-600 line-clamp-1 mt-0.5">
                            {post.excerpt}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="bg-[#F5EBDD] text-[#06312d] text-xs font-medium px-3 py-1 rounded-full">
                        {post.category}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-gray-600">{post.author}</td>
                    <td className="py-4 px-4 text-gray-600">
                      {formatDisplayDate(post.publishDate)}
                    </td>
                    <td className="py-4 px-4">
                      {post.status === 'Published' ? (
                        <span className="inline-flex items-center gap-1.5 bg-[#E8F5EE] text-[#07765A] text-xs font-semibold px-3 py-1 rounded-full">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#07765A]"></span>
                          Published
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
                          Draft
                        </span>
                      )}
                    </td>
                    <td className="py-4 pl-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(post)}
                          className="p-1.5 text-gray-600 hover:text-[#07765A] cursor-pointer"
                          title="Edit article"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeletePost(post._id)}
                          className="p-1.5 text-gray-600 hover:text-rose-700 cursor-pointer"
                          title="Delete article"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-10 text-center text-sm text-gray-600">
                    No blog articles found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-[#FFF9F0] border border-[#E6D8C3] rounded-2xl max-w-lg w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#E6D8C3] pb-4 mb-5">
              <h3 className="text-lg font-bold text-[#06312d]">
                {editingPost ? 'Edit Blog Article' : 'Create New Article'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-gray-600 hover:text-[#06312d] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePost} className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-[#06312d] mb-1.5">
                  Article Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter article headline..."
                  className="w-full bg-white border border-[#E6D8C3] text-[#06312d] rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#07765A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#06312d] mb-1.5">
                  Cover Image URL
                </label>
                <input
                  type="url"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="w-full bg-white border border-[#E6D8C3] text-[#06312d] rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#07765A]"
                />
                {coverImage.trim() && (
                  <img
                    src={coverImage}
                    alt="Cover preview"
                    className="mt-2 h-28 w-full object-cover rounded-xl border border-[#E6D8C3]"
                  />
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#06312d] mb-1.5">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-white border border-[#E6D8C3] text-[#06312d] rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#07765A]"
                  >
                    <option value="Mental Wellness">Mental Wellness</option>
                    <option value="Therapy Guide">Therapy Guide</option>
                    <option value="Stress & Anxiety">Stress & Anxiety</option>
                    <option value="Relationships">Relationships</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#06312d] mb-1.5">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full bg-white border border-[#E6D8C3] text-[#06312d] rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#07765A]"
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#06312d] mb-1.5">
                    Author
                  </label>
                  <input
                    type="text"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full bg-white border border-[#E6D8C3] text-[#06312d] rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#07765A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#06312d] mb-1.5">
                    Publish Date
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-white border border-[#E6D8C3] text-[#06312d] rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#07765A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#06312d] mb-1.5">
                  Article Content / Summary
                </label>
                <textarea
                  rows="4"
                  required
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="Write your article content here..."
                  className="w-full bg-white border border-[#E6D8C3] text-[#06312d] rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#07765A]"
                ></textarea>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#E6D8C3]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-full bg-[#F5EBDD] hover:bg-[#ebd9c3] border border-[#E6D8C3] text-xs font-semibold text-[#06312d] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] hover:opacity-95 text-white text-xs font-semibold cursor-pointer"
                >
                  {editingPost ? 'Update Article' : 'Publish Article'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}