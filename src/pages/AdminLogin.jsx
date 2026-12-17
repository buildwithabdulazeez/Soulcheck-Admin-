import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mail, KeyRound, Eye, EyeOff, HeartPulse } from 'lucide-react'
import logo from '../assets/logo.png'
import { login, forgotPassword } from '../data/api'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [infoMessage, setInfoMessage] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setInfoMessage('')
    setLoading(true)

    try {
      const res = await login(email, password)
      const { token } = res.data
      if (token) {
        localStorage.setItem('adminToken', token)
        navigate('/admin/dashboard', { replace: true })
      } else {
        setError('Login failed. No token received.')
      }
    } catch (err) {
      setError(
        err.response?.data?.message || 'Invalid admin email or password.'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleForgotPassword = async () => {
    setError('')
    setInfoMessage('')
    if (!email.trim()) {
      setError('Please enter your admin email address first.')
      return
    }
    try {
      const res = await forgotPassword(email.trim())
      setInfoMessage(
        res.data?.message || 'Password reset code sent to admin email.'
      )
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to send reset code right now.'
      )
    }
  }

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between bg-[#F5EBDD] border-r border-[#E6D8C3] text-[#06312d] p-12 xl:p-16">
        <div>
          <img
            src={logo}
            alt="SoulCheck.ng"
            className="h-11 w-auto object-contain rounded-lg"
          />
        </div>

        <div className="max-w-lg">
          <p className="text-xs font-bold uppercase tracking-widest text-[#07765A] mb-4">
            ADMIN DASHBOARD
          </p>

          <h1 className="text-4xl xl:text-5xl font-bold leading-tight mb-5 text-[#06312d]">
            Mental Health, Managed With <br /> Clarity{' '}
            <HeartPulse className="inline-block w-9 h-9 text-[#07765A] ml-1" />
          </h1>

          <p className="text-sm xl:text-base text-gray-700 leading-relaxed mb-10">
            Your Central Command For Therapists, Bookings, Payments, And Platform Health: All In One Place.
          </p>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white border border-[#E6D8C3] text-[#06312d] rounded-2xl p-5 shadow-2xs">
              <p className="text-2xl font-bold text-[#06312d]">44+</p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-600 mt-1">
                THERAPISTS
              </p>
            </div>

            <div className="bg-white border border-[#E6D8C3] text-[#06312d] rounded-2xl p-5 shadow-2xs">
              <p className="text-2xl font-bold text-[#06312d]">418+</p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-600 mt-1">
                CLIENTS
              </p>
            </div>

            <div className="bg-white border border-[#E6D8C3] text-[#06312d] rounded-2xl p-5 shadow-2xs">
              <p className="text-2xl font-bold text-[#06312d]">₦18.4M</p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-600 mt-1">
                REVENUE
              </p>
            </div>
          </div>
        </div>

        <div className="border-l-2 border-[#07765A] pl-4 max-w-md">
          <p className="text-xs italic text-gray-700 leading-relaxed">
            “SoulCheck Connects Nigerians With The Right Therapist: No Stigma, No Barriers.”
          </p>
        </div>
      </div>

      <div className="bg-[#FFF9F0] flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-12">
        <div className="w-full max-w-md mx-auto">
          <div className="lg:hidden mb-8">
            <img src={logo} alt="SoulCheck.ng" className="h-10 w-auto object-contain" />
          </div>

          <h2 className="text-3xl font-bold text-[#06312d] mb-2">
            Welcome back
          </h2>
          <p className="text-sm text-gray-600 mb-8">
            Sign in to your admin account to continue.
          </p>

          {error && (
            <div className="mb-4 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-medium text-rose-700">
              {error}
            </div>
          )}

          {infoMessage && (
            <div className="mb-4 rounded-xl bg-[#E8F5EE] border border-[#07765A]/20 px-4 py-3 text-xs font-medium text-[#07765A]">
              {infoMessage}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold text-[#06312d] mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-600 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="info@soulcheck.ng"
                  className="w-full bg-white border border-[#E6D8C3] rounded-full pl-11 pr-4 py-3 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-[#06312d] mb-2"
              >
                Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-gray-600 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full bg-white border border-[#E6D8C3] rounded-full pl-11 pr-11 py-3 text-sm text-[#06312d] focus:outline-none focus:ring-2 focus:ring-[#07765A]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-600 hover:text-[#06312d] absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-[#E6D8C3] text-[#07765A] focus:ring-[#07765A]"
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-[#07765A] font-medium hover:underline cursor-pointer"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] hover:opacity-95 disabled:opacity-60 text-white font-semibold text-sm py-3.5 rounded-full shadow-sm transition duration-200 cursor-pointer"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-gray-600">
            Having trouble? Email{' '}
            <a
              href="mailto:help@soulcheck.ng"
              className="text-[#07765A] font-semibold hover:underline"
            >
              help@soulcheck.ng
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}