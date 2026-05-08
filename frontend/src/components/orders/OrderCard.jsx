// src/components/orders/OrderCard.jsx
import { Package, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'
import { formatCurrency, formatDate } from '../../utils/helpers'
import Badge from '../common/Badge'

export default function OrderCard({ order }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center">
            <Package size={18} className="text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5">Order #{order.id.slice(-8).toUpperCase()}</p>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              {formatCurrency(order.total)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <Badge color="green">{order.status || 'paid'}</Badge>
            <p className="text-xs text-slate-400 mt-1">{formatDate(order.createdAt)}</p>
          </div>
          <button
            onClick={() => setExpanded((e) => !e)}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 transition-colors"
          >
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile date/status */}
      <div className="sm:hidden px-4 pb-3 flex items-center justify-between">
        <Badge color="green">{order.status || 'paid'}</Badge>
        <p className="text-xs text-slate-400">{formatDate(order.createdAt)}</p>
      </div>

      {/* Expanded items */}
      {expanded && (
        <div className="border-t border-slate-100 dark:border-slate-700 divide-y divide-slate-50 dark:divide-slate-700/50">
          {(order.items || []).map((item, i) => (
            <div key={i} className="flex items-center gap-3 px-4 sm:px-5 py-3">
              <div className="w-10 h-10 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-700 flex-shrink-0">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover"
                  onError={(e) => { e.target.style.display = 'none' }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-800 dark:text-slate-100 truncate">{item.title}</p>
                <p className="text-xs text-slate-400">Qty: {item.quantity}</p>
              </div>
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                {formatCurrency(item.price * item.quantity)}
              </span>
            </div>
          ))}
          <div className="px-4 sm:px-5 py-3 flex justify-end">
            <span className="text-sm font-bold text-slate-900 dark:text-white">
              Total: {formatCurrency(order.total)}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
