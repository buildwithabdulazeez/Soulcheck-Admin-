import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import AdminLayout from './components/AdminLayout'

import AdminLogin from './pages/AdminLogin'
import Dashboard from './pages/Dashboard'
import Therapists from './pages/Therapists'
import Bookings from './pages/Bookings'
import Payments from './pages/Payment'
import Clients from './pages/Clients'
import Blogs from './pages/Blogs'
import Messages from './pages/Messages'

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('adminToken')
  if (!token) {
    return <Navigate to="/admin/login" replace />
  }
  return children
}

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/admin/login" replace />} />

        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="therapists" element={<Therapists />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="payments" element={<Payments />} />
          <Route path="clients" element={<Clients />} />
          <Route path="blogs" element={<Blogs />} />
          <Route path="messages" element={<Messages />} />
        </Route>

        <Route path="*" element={<Navigate to="/admin/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}