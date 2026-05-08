// src/pages/CartPage.jsx
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import CartItem from '../components/cart/CartItem'
import Button from '../components/common/Button'
import { formatCurrency } from '../utils/helpers'
import { checkout } from '../services/stripeService'
import toast from 'react-hot-toast'
import { ShoppingBag, ArrowRight, Truck } from 'lucide-react'

const SHIPPING_THRESHOLD = 50 // Free shipping above $50

export default function CartPage() {
  const { items, totalPrice, totalItems } = useCart()
  const { user }     = useAuth()
  const navigate     = useNavigate()
  const [loading, setLoading] = useState(false)

  const shipping = totalPrice >= SHIPPING_THRESHOLD ? 0 : 4.99
  const tax      = totalPrice * 0.08
  const grandTotal = totalPrice + shipping + tax

  const handleCheckout = async () => {
    if (!user) {
      toast.error('Please log in to checkout')
      navigate('/login')
      return
    }
    if (!items.length) return

    setLoading(true)
    try {
      // Server creates Stripe Checkout Session; browser redirects to Stripe-hosted payment page.
      await checkout(items, {
        userId: user.uid,
        shipping,
        tax,
      })
      // Note: no finally { setLoading(false) } — page unloads on redirect to Stripe
    } catch (err) {
      toast.error(err.message || 'Checkout failed')
      setLoading(false)
    }
  }

  if (!items.length) {
    return (
      <div className="flex-1 bg-slate-50 dark:bg-slate-950 flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <ShoppingBag size={64} className="mx-auto text-slate-200 dark:text-slate-700" />
          <h2 className="text-xl font-bold text-slate-700 dark:text-slate-300">Your cart is empty</h2>
          <p className="text-slate-400 text-sm">Add some products to get started!</p>
          <Link to="/">
            <Button>Browse Products</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 bg-slate-50 dark:bg-slate-950 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
          Shopping Cart
          <span className="ml-2 text-base font-normal text-slate-400">({totalItems} items)</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* ── Cart items ─────────────────────────── */}
          <div className="lg:col-span-2 space-y-3">
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          {/* ── Order summary ──────────────────────── */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-5 sticky top-24">
              <h2 className="font-bold text-slate-900 dark:text-white text-lg mb-4">Order Summary</h2>

              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Subtotal</span>
                  <span>{formatCurrency(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>
                    {shipping === 0 ? 'FREE' : formatCurrency(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Tax (8%)</span>
                  <span>{formatCurrency(tax)}</span>
                </div>
                <div className="border-t border-slate-100 dark:border-slate-700 pt-2.5 flex justify-between font-bold text-slate-900 dark:text-white text-base">
                  <span>Total</span>
                  <span>{formatCurrency(grandTotal)}</span>
                </div>
              </div>

              {/* Free shipping progress */}
              {totalPrice < SHIPPING_THRESHOLD && (
                <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl text-xs text-amber-700 dark:text-amber-300">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <Truck size={13} />
                    <span>Add {formatCurrency(SHIPPING_THRESHOLD - totalPrice)} more for free shipping</span>
                  </div>
                  <div className="h-1.5 bg-amber-100 dark:bg-amber-900/40 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-400 rounded-full transition-all duration-300"
                      style={{ width: `${(totalPrice / SHIPPING_THRESHOLD) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              <Button
                fullWidth
                size="lg"
                loading={loading}
                onClick={handleCheckout}
                className="mt-4 rounded-xl"
              >
                Checkout <ArrowRight size={16} />
              </Button>

              <p className="text-xs text-slate-400 text-center mt-3">
                Secured by Stripe (test mode — use card 4242 4242 4242 4242)
              </p>

              <Link to="/" className="block text-center text-xs text-indigo-600 dark:text-indigo-400 hover:underline mt-3">
                ← Continue shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
