// src/components/product/ProductCard.jsx
import { useState } from 'react'
import { ShoppingCart, Star, Check } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { formatCurrency } from '../../utils/helpers'
import toast from 'react-hot-toast'
import Badge from '../common/Badge'

export default function ProductCard({ product }) {
  const { addItem }  = useCart()
  const { user }     = useAuth()
  const navigate     = useNavigate()
  const [added, setAdded] = useState(false)
  const [imgError, setImgError] = useState(false)

  const handleAddToCart = () => {
    if (!user) {
      toast.error('Please log in to add items to your cart')
      navigate('/login')
      return
    }
    addItem(product)
    setAdded(true)
    toast.success(`${product.title} added to cart!`)
    setTimeout(() => setAdded(false), 2000)
  }

  const categoryColor = {
    Electronics: 'indigo',
    Clothing:    'green',
    Footwear:    'amber',
    Accessories: 'red',
    Home:        'slate',
  }[product.category] || 'slate'

  return (
    <div className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-700 transition-card flex flex-col">

      {/* ── Product image ───────────────────────────── */}
      <div className="relative overflow-hidden bg-slate-50 dark:bg-slate-700/50 h-52">
        {!imgError ? (
          <img
            src={product.image}
            alt={product.title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl text-slate-300">
            🖼️
          </div>
        )}
        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <Badge color={categoryColor}>{product.category}</Badge>
        </div>
        {/* Low stock warning */}
        {product.stock <= 5 && product.stock > 0 && (
          <div className="absolute top-3 right-3">
            <Badge color="amber">Only {product.stock} left</Badge>
          </div>
        )}
      </div>

      {/* ── Product info ────────────────────────────── */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 line-clamp-2 leading-snug">
          {product.title}
        </h3>

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-1">
            <Star size={13} className="fill-amber-400 text-amber-400" />
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {product.rating.toFixed(1)}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between mt-auto pt-2">
          <span className="text-lg font-bold text-slate-900 dark:text-white">
            {formatCurrency(product.price)}
          </span>

          <button
            onClick={handleAddToCart}
            disabled={added}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
              added
                ? 'bg-green-500 text-white'
                : 'bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white'
            }`}
          >
            {added ? (
              <><Check size={14} /> Added</>
            ) : (
              <><ShoppingCart size={14} /> Add to Cart</>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
