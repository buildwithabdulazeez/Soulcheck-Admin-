import React, { useState } from 'react'
import {
  CheckCircle2,
  Hourglass,
  Ban,
  RotateCcw,
  Download,
  Wallet,
} from 'lucide-react'

export default function Payments() {
  const [activeView, setActiveView] = useState('payouts')
  const [statusFilter, setStatusFilter] = useState('All')

  // Manual Therapist Payout Tracker State
  const [payouts, setPayouts] = useState([
    {
      id: 1,
      initials: 'AB',
      color: 'bg-[#06312d]',
      therapistName: 'Dr. Aisha Bello',
      bankInfo: 'GTBank • 0123456789',
      completedSessions: 12,
      totalGenerated: 180000,
      commission: 27000,
      amountOwed: 153000,
      isPaid: false,
    },
    {
      id: 2,
      initials: 'SO',
      color: 'bg-[#07765A]',
      therapistName: 'Dr. Sarah Okoro',
      bankInfo: 'Access Bank • 0987654321',
      completedSessions: 10,
      totalGenerated: 150000,
      commission: 22500,
      amountOwed: 127500,
      isPaid: false,
    },
    {
      id: 3,
      initials: 'KO',
      color: 'bg-[#0c3e3b]',
      therapistName: 'Dr. Kolade Osei',
      bankInfo: 'Zenith Bank • 2045678912',
      completedSessions: 8,
      totalGenerated: 120000,
      commission: 18000,
      amountOwed: 102000,
      isPaid: true,
    },
    {
      id: 4,
      initials: 'AF',
      color: 'bg-amber-600',
      therapistName: 'Dr. Adebayo Funke',
      bankInfo: 'UBA • 2134567890',
      completedSessions: 6,
      totalGenerated: 90000,
      commission: 13500,
      amountOwed: 76500,
      isPaid: true,
    },
  ])

  const togglePaidStatus = (id) => {
    setPayouts(
      payouts.map((p) => (p.id === id ? { ...p, isPaid: !p.isPaid } : p))
    )
  }

  const transactions = [
    {
      id: 'TXN-88201',
      client: 'Tolu Adeyemi',
      email: 'tolu.adeyemi@gmail.com',
      therapist: 'Dr. Aisha Bello',
      gross: '₦15,000',
      net: 'Net ₦12,750',
      method: 'Card',
      date: 'Nov 23, 2026',
      booking: '#BK-0041',
      status: 'Successful',
    },
    {
      id: 'TXN-88202',
      client: 'Kemi Lawal',
      email: 'kemi.lawal@yahoo.com',
      therapist: 'Dr. Musa Ade',
      gross: '₦10,000',
      net: 'Net ₦8,500',
      method: 'Bank Transfer',
      date: 'Nov 22, 2026',
      booking: '#BK-0042',
      status: 'Successful',
    },
    {
      id: 'TXN-88203',
      client: 'Daniel Eze',
      email: 'daniel.eze@gmail.com',
      therapist: 'Dr. Sarah Okoro',
      gross: '₦15,000',
      net: 'Net ₦12,750',
      method: 'USSD Code',
      date: 'Nov 21, 2026',
      booking: '#BK-0043',
      status: 'Pending',
    },
    {
      id: 'TXN-88190',
      client: 'Chidi Okafor',
      email: 'chidi.okafor@gmail.com',
      therapist: 'Dr. Aisha Bello',
      gross: '₦15,000',
      net: 'Failed',
      method: 'Paystack',
      date: 'Nov 19, 2026',
      booking: '#BK-0035',
      status: 'Failed',
    },
    {
      id: 'TXN-88175',
      client: 'Bisi Martins',
      email: 'bisi.martins@gmail.com',
      therapist: 'Dr. Kolade Osei',
      gross: '₦15,000',
      net: 'Refunded',
      method: 'Card',
      date: 'Nov 17, 2026',
      booking: '#BK-0029',
      status: 'Refunded',
    },
  ]

  const filteredTransactions = transactions.filter(
    (txn) => statusFilter === 'All' || txn.status === statusFilter
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#06312d]">
            Payments & Payouts
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Track Paystack revenue, platform commission, and therapist payouts.
          </p>
        </div>

        <button
          type="button"
          onClick={() => alert('Financial report exported!')}
          className="inline-flex items-center gap-2 bg-[#F5EBDD] border border-[#E6D8C3] hover:bg-[#ebd9c3] text-[#06312d] text-xs font-semibold px-4 py-2.5 rounded-full shadow-2xs transition cursor-pointer w-fit"
        >
          <Download className="w-4 h-4" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Designer Gradient Revenue Banner with Overlapping Dark Green Circles */}
      <div className="relative overflow-hidden bg-white border border-[#E6D8C3] rounded-2xl p-6 sm:p-8 text-[#06312d] flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-2xs">
        {/* Overlapping Dark Green Decorative Circles on Right */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute -top-12 right-44 w-72 h-72 rounded-full bg-[#FFF9F0]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute -bottom-14 right-4 w-72 h-72 rounded-full bg-[#F5EBDD]/70"
        />

        {/* Left Revenue Info */}
        <div className="relative z-10">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#07765A]">
            TOTAL REVENUE — ALL TIME
          </p>
          <p className="text-3xl sm:text-4xl font-bold text-[#06312d] mt-2">₦18,450,000</p>
          <div className="flex items-center gap-2 mt-3 text-xs text-gray-600">
            <span className="bg-[#E8F5EE] border border-[#E6D8C3] text-[#07765A] font-semibold px-2.5 py-0.5 rounded-full">
              ↑ 14%
            </span>
            <span>compared to last month</span>
          </div>
        </div>

        {/* Right Metrics Inside Overlapping Circles */}
        <div className="relative z-10 grid grid-cols-3 gap-6 sm:gap-10 border-t lg:border-t-0 pt-4 lg:pt-0 border-[#E6D8C3] lg:pr-4">
          <div className="text-left lg:text-center">
            <p className="text-lg sm:text-xl font-bold text-[#06312d]">₦2.76M</p>
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-600 mt-0.5">
              COMMISSION (15%)
            </p>
          </div>

          <div className="text-left lg:text-center">
            <p className="text-lg sm:text-xl font-bold text-[#06312d]">₦120k</p>
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-600 mt-0.5">
              TODAY
            </p>
          </div>

          <div className="text-left lg:text-center">
            <p className="text-lg sm:text-xl font-bold text-[#06312d]">₦13,800</p>
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-600 mt-0.5">
              AVG. SESSION
            </p>
          </div>
        </div>
      </div>

      {/* 4 Status Cards (Synced via Paystack Webhooks) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-[#E6D8C3] p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-10 h-10 rounded-full bg-[#E8F5EE] text-[#07765A] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-[#06312d]">1,240</p>
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-600">
              SUCCESSFUL
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E6D8C3] p-5 flex items-center gap-4 shadow-2xs">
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

        <div className="bg-white rounded-2xl border border-[#E6D8C3] p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-10 h-10 rounded-full bg-rose-50 text-rose-700 flex items-center justify-center shrink-0">
            <Ban className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-[#06312d]">18</p>
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-600">
              FAILED
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E6D8C3] p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-10 h-10 rounded-full bg-[#F5EBDD] text-[#06312d] flex items-center justify-center shrink-0">
            <RotateCcw className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-[#06312d]">31</p>
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-600">
              REFUNDED
            </p>
          </div>
        </div>
      </div>

      {/* View Switcher: Manual Payout Tracker vs Transaction History */}
      <div className="bg-white border border-[#E6D8C3] rounded-full p-1.5 inline-flex items-center gap-1 shadow-2xs">
        <button
          type="button"
          onClick={() => setActiveView('payouts')}
          className={`px-5 py-2 rounded-full text-xs font-semibold flex items-center gap-2 transition cursor-pointer ${
            activeView === 'payouts'
              ? 'bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white'
              : 'text-gray-600 hover:text-[#06312d]'
          }`}
        >
          <Wallet className="w-3.5 h-3.5" />
          <span>Therapist Payout Tracker</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveView('transactions')}
          className={`px-5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
            activeView === 'transactions'
              ? 'bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white'
              : 'text-gray-600 hover:text-[#06312d]'
          }`}
        >
          Paystack Transaction History
        </button>
      </div>

      {/* VIEW 1: Manual Payout Tracker */}
      {activeView === 'payouts' && (
        <div className="bg-white rounded-2xl border border-[#E6D8C3] p-6 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="text-base font-bold text-[#06312d]">
                Manual Therapist Payout Tracker
              </h2>
              <p className="text-xs text-gray-600">
                Click the status toggle after transferring each therapist's 85% earnings.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#F5EBDD] text-[#06312d]">
                <tr className="border-b border-[#E6D8C3] text-[11px] font-bold uppercase tracking-wider text-[#06312d]">
                  <th className="py-3 pr-4">THERAPIST</th>
                  <th className="py-3 px-4">SESSIONS</th>
                  <th className="py-3 px-4">TOTAL REVENUE</th>
                  <th className="py-3 px-4">SOULCHECK FEE (15%)</th>
                  <th className="py-3 px-4">AMOUNT OWED (85%)</th>
                  <th className="py-3 pl-4 text-right">PAYOUT STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6D8C3]/60 text-sm">
                {payouts.map((p) => (
                  <tr key={p.id} className="hover:bg-[#FFF9F0] transition">
                    <td className="py-3.5 pr-4">
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-8 h-8 rounded-lg ${p.color} text-white text-xs font-bold flex items-center justify-center shrink-0`}
                        >
                          {p.initials}
                        </span>
                        <div>
                          <p className="font-semibold text-[#06312d]">
                            {p.therapistName}
                          </p>
                          <p className="text-xs text-gray-600">{p.bankInfo}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-gray-700">
                      {p.completedSessions} sessions
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#06312d]">
                      ₦{p.totalGenerated.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-gray-600">
                      ₦{p.commission.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#07765A]">
                      ₦{p.amountOwed.toLocaleString()}
                    </td>
                    <td className="py-3.5 pl-4 text-right">
                      <button
                        type="button"
                        onClick={() => togglePaidStatus(p.id)}
                        className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                          p.isPaid
                            ? 'bg-[#E8F5EE] text-[#07765A]'
                            : 'bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            p.isPaid ? 'bg-[#07765A]' : 'bg-amber-600'
                          }`}
                        ></span>
                        {p.isPaid ? 'Paid' : 'Mark as Paid'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 2: Paystack Transaction History */}
      {activeView === 'transactions' && (
        <div className="bg-white rounded-2xl border border-[#E6D8C3] p-6 shadow-2xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-bold text-[#06312d]">
              Transaction History
            </h2>

            <div className="flex flex-wrap items-center gap-1.5">
              {['All', 'Successful', 'Pending', 'Failed', 'Refunded'].map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-3.5 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                      statusFilter === st
                        ? 'bg-[linear-gradient(90deg,#07765A_29%,#43B692_100%)] text-white'
                        : 'bg-[#F5EBDD] text-[#06312d] hover:bg-[#ebd9c3]'
                    }`}
                  >
                    {st}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#F5EBDD] text-[#06312d]">
                <tr className="border-b border-[#E6D8C3] text-[11px] font-bold uppercase tracking-wider text-[#06312d]">
                  <th className="py-3 pr-4">TRANSACTION ID</th>
                  <th className="py-3 px-4">CLIENT</th>
                  <th className="py-3 px-4">THERAPIST</th>
                  <th className="py-3 px-4">AMOUNT</th>
                  <th className="py-3 px-4">METHOD</th>
                  <th className="py-3 px-4">DATE</th>
                  <th className="py-3 pl-4">BOOKING</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6D8C3]/60 text-sm">
                {filteredTransactions.map((txn) => (
                  <tr key={txn.id} className="hover:bg-[#FFF9F0] transition">
                    <td className="py-3.5 pr-4 font-semibold text-[#07765A] text-xs">
                      {txn.id}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-[#06312d]">{txn.client}</p>
                      <p className="text-xs text-gray-600">{txn.email}</p>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-gray-700">
                      {txn.therapist}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-bold text-[#06312d]">{txn.gross}</p>
                      <p
                        className={`text-xs font-semibold ${
                          txn.status === 'Failed'
                            ? 'text-rose-700'
                            : txn.status === 'Refunded'
                              ? 'text-gray-600'
                              : txn.status === 'Pending'
                                ? 'text-amber-700'
                                : 'text-[#07765A]'
                        }`}
                      >
                        {txn.net}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-gray-600">{txn.method}</td>
                    <td className="py-3.5 px-4 text-gray-600">{txn.date}</td>
                    <td className="py-3.5 pl-4 font-semibold text-[#07765A] text-xs">
                      {txn.booking}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
