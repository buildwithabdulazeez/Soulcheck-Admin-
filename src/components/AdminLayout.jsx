import React, { useState, useEffect } from 'react'
import { NavLink, Link, Outlet, useNavigate } from 'react-router-dom'
import {
  LayoutGrid,
  Stethoscope,
  Calendar,
  CreditCard,
  Users,
  FileText,
  MessageSquare,
  Bell,
  LogOut,
  Menu,
  X,
} from 'lucide-react'
import logo from '../assets/logo.png'
import { getMe } from '../data/api'

export default function AdminLayout() {
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [adminEmail, setAdminEmail] = useState('Admin')
  const [pendingApplications, setPendingApplications] = useState(0)
  const [unreadMessages, setUnreadMessages] = useState(0)

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getMe()
        if (res.data?.admin?.email) {
          setAdminEmail(res.data.admin.email)
        }
        if (res.data?.badges) {
          setPendingApplications(res.data.badges.pendingApplications || 0)
          setUnreadMessages(res.data.badges.unreadMessages || 0)
        }
      } catch (err) {
        if (err.response && err.response.status === 401) {
          localStorage.removeItem('adminToken')
          navigate('/admin/login', { replace: true })
        }
      }
    }

    fetchProfile()
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    navigate('/admin/login', { replace: true })
  }

  const closeSidebar = () => setSidebarOpen(false)

  const linkStyle = ({ isActive }) =>
    `flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white shadow-xs'
        : 'text-[#06312d] hover:bg-[#FFF9F0]'
    }`

  const totalNotifications = pendingApplications + unreadMessages

  return (
    <div className="min-h-screen bg-[#FFF9F0] flex text-gray-700">
      {sidebarOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        ></div>
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#F5EBDD] border-r border-[#E6D8C3] flex flex-col justify-between transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          <div className="h-20 px-6 flex items-center justify-between border-b border-[#E6D8C3]">
            <Link to="/admin/dashboard" onClick={closeSidebar}>
              <img src={logo} alt="SoulCheck.ng" className="h-10 w-auto object-contain" />
            </Link>
            <button
              type="button"
              onClick={closeSidebar}
              className="lg:hidden text-gray-600 hover:text-[#06312d] p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="p-4 space-y-6">
            <div>
              <p className="px-4 text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-2">
                OVERVIEW
              </p>
              <NavLink
                to="/admin/dashboard"
                onClick={closeSidebar}
                className={linkStyle}
              >
                <span className="flex items-center gap-3">
                  <LayoutGrid className="w-4 h-4" />
                  <span>Dashboard</span>
                </span>
              </NavLink>
            </div>

            <div>
              <p className="px-4 text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-2">
                MANAGEMENT
              </p>
              <div className="space-y-1.5">
                <NavLink
                  to="/admin/therapists"
                  onClick={closeSidebar}
                  className={linkStyle}
                >
                  <span className="flex items-center gap-3">
                    <Stethoscope className="w-4 h-4" />
                    <span>Therapists</span>
                  </span>
                  {pendingApplications > 0 && (
                    <span className="bg-[#E8F5EE] text-[#07765A] text-xs font-bold px-2 py-0.5 rounded-full">
                      {pendingApplications}
                    </span>
                  )}
                </NavLink>

                <NavLink
                  to="/admin/bookings"
                  onClick={closeSidebar}
                  className={linkStyle}
                >
                  <span className="flex items-center gap-3">
                    <Calendar className="w-4 h-4" />
                    <span>Bookings</span>
                  </span>
                </NavLink>

                <NavLink
                  to="/admin/payments"
                  onClick={closeSidebar}
                  className={linkStyle}
                >
                  <span className="flex items-center gap-3">
                    <CreditCard className="w-4 h-4" />
                    <span>Payments</span>
                  </span>
                </NavLink>

                <NavLink
                  to="/admin/clients"
                  onClick={closeSidebar}
                  className={linkStyle}
                >
                  <span className="flex items-center gap-3">
                    <Users className="w-4 h-4" />
                    <span>Clients</span>
                  </span>
                </NavLink>
              </div>
            </div>

            <div>
              <p className="px-4 text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-2">
                CONTENT
              </p>
              <div className="space-y-1.5">
                <NavLink
                  to="/admin/blogs"
                  onClick={closeSidebar}
                  className={linkStyle}
                >
                  <span className="flex items-center gap-3">
                    <FileText className="w-4 h-4" />
                    <span>Blogs</span>
                  </span>
                </NavLink>

                <NavLink
                  to="/admin/messages"
                  onClick={closeSidebar}
                  className={linkStyle}
                >
                  <span className="flex items-center gap-3">
                    <MessageSquare className="w-4 h-4" />
                    <span>Messages</span>
                  </span>
                  {unreadMessages > 0 && (
                    <span className="bg-[#E8F5EE] text-[#07765A] text-xs font-bold px-2 py-0.5 rounded-full">
                      {unreadMessages}
                    </span>
                  )}
                </NavLink>
              </div>
            </div>
          </nav>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-[#F5EBDD] border-b border-[#E6D8C3] px-4 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-[#06312d] hover:bg-[#FFF9F0]"
              aria-label="Open sidebar"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              className="relative w-10 h-10 rounded-full bg-[#FFF9F0] border border-[#E6D8C3] flex items-center justify-center text-amber-600 hover:bg-white transition cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4 fill-amber-500" />
              {totalNotifications > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white text-[10px] font-bold flex items-center justify-center">
                  {totalNotifications}
                </span>
              )}
            </button>

            <div className="flex items-center gap-2.5 border border-[#E6D8C3] rounded-full pl-1.5 pr-4 py-1 bg-[#FFF9F0]">
              <span className="w-7 h-7 rounded-full bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white text-xs font-bold flex items-center justify-center">
                AD
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#06312d]">
                {adminEmail}
              </span>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 bg-[#FFF9F0] border border-[#E6D8C3] hover:bg-[#ebd9c3] text-[#06312d] text-xs sm:text-sm font-medium px-4 py-2 rounded-full transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto bg-[#FFF9F0]">
          <Outlet />
        </main>
      </div>
    </div>
  )
}