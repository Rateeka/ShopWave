// src/pages/ProfilePage.jsx
import { useAuth } from '../context/AuthContext'
import { useOrders } from '../hooks/useOrders'
import { useNavigate } from 'react-router-dom'
import OrderCard from '../components/orders/OrderCard'
import Button from '../components/common/Button'
import { formatCurrency } from '../utils/helpers'
import { LogOut, Mail, ShoppingBag, Package } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const { orders, loading } = useOrders()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    toast.success('Logged out!')
    navigate('/')
  }

  const totalSpent = orders.reduce((s, o) => s + (o.total || 0), 0)
  const initials   = (user?.displayName || user?.email || 'U')
    .split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2)

  return (
    <div className="flex-1 bg-slate-50 dark:bg-slate-950 py-8 px-4">
      <div className="max-w-3xl mx-auto space-y-6">

        {/* ── Profile card ──────────────────────────── */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-700 dark:text-indigo-300 text-2xl font-bold flex-shrink-0">
              {initials}
            </div>

            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                {user?.displayName || 'Shopper'}
              </h1>
              <div className="flex items-center justify-center sm:justify-start gap-1.5 text-slate-500 dark:text-slate-400 text-sm mt-1">
                <Mail size={14} />
                <span>{user?.email}</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Member since {new Date(user?.metadata?.creationTime).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
              </p>
            </div>

            <Button variant="secondary" size="sm" onClick={handleLogout} className="flex-shrink-0">
              <LogOut size={14} /> Log out
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
            <div className="text-center p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
              <div className="flex items-center justify-center gap-1.5 text-slate-400 dark:text-slate-500 text-xs mb-1">
                <Package size={12} /> Total Orders
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{orders.length}</p>
            </div>
            <div className="text-center p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
              <div className="flex items-center justify-center gap-1.5 text-slate-400 dark:text-slate-500 text-xs mb-1">
                <ShoppingBag size={12} /> Total Spent
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{formatCurrency(totalSpent)}</p>
            </div>
          </div>
        </div>

        {/* ── Recent orders ─────────────────────────── */}
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Recent Orders</h2>
          {loading ? (
            <div className="space-y-3">
              {[1,2].map((i) => <div key={i} className="h-16 skeleton rounded-2xl" />)}
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
              <p className="text-slate-400 text-sm">No orders yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.slice(0, 5).map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
