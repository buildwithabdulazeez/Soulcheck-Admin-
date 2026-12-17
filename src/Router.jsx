import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

// Layout
import AdminLayout from './components/AdminLayout'

// Pages
// import AdminLogin from './pages/AdminLogin'
import AdminLogin from './pages/AdminLogin'
// import Dashboard from './pages/Dashboard'
import Dashboard from './pages/Dashboard'
// import Therapists from './pages/Therapists'
import Therapists from './pages/Therapists'
// import Bookings from './pages/Bookings'
import Bookings from './pages/Bookings'
// import Payments from './pages/Payments'
import Payments from './pages/Payment'
// import Clients from './pages/Clients'
import Clients from './pages/Clients'
// import Blogs from './pages/Blogs'
import Blogs from './pages/Blogs'
// import Messages from './pages/Messages'
import Messages from './pages/Messages'

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default redirect to login */}
        <Route path="/" element={<Navigate to="/admin/login" replace />} />

        {/* Admin Login */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Admin Panel Nested Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="therapists" element={<Therapists />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="payments" element={<Payments />} />
          <Route path="clients" element={<Clients />} />
          <Route path="blogs" element={<Blogs />} />
          <Route path="messages" element={<Messages />} />
        </Route>

        {/* Catch-all fallback */}
        <Route path="*" element={<Navigate to="/admin/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}