// src/pages/OrdersPage.jsx
import { useOrders } from '../hooks/useOrders'
import OrderCard from '../components/orders/OrderCard'
import { ProductCardSkeleton } from '../components/common/Skeleton'
import { Link } from 'react-router-dom'
import { Package } from 'lucide-react'
import Button from '../components/common/Button'

export default function OrdersPage() {
  const { orders, loading, error } = useOrders()

  return (
    <div className="flex-1 bg-slate-50 dark:bg-slate-950 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Orders</h1>
          <Link to="/"><Button variant="secondary" size="sm">Shop More</Button></Link>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1,2,3].map((i) => (
              <div key={i} className="h-20 skeleton rounded-2xl" />
            ))}
          </div>
        ) : error ? (
          <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-xl text-red-600 text-sm">{error}</div>
        ) : orders.length === 0 ? (
          <div className="text-center py-24 space-y-4">
            <Package size={56} className="mx-auto text-slate-200 dark:text-slate-700" />
            <p className="text-lg font-semibold text-slate-600 dark:text-slate-400">No orders yet</p>
            <p className="text-sm text-slate-400">Your order history will appear here</p>
            <Link to="/"><Button>Start Shopping</Button></Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
