// src/pages/SuccessPage.jsx

import { Link, useSearchParams } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { createOrder } from '../services/orderService'
import toast from 'react-hot-toast'
import Button from '../components/common/Button'

export default function SuccessPage() {
  const { items, totalPrice, emptyCart } = useCart()
  const { user } = useAuth()
  const [searchParams] = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const processedRef = useRef(false)

  useEffect(() => {
    // Prevent double-processing in StrictMode or on re-renders
    if (processedRef.current) return
    
    const finalizeOrder = async () => {
      if (items.length > 0 && user) {
        try {
          processedRef.current = true
          await createOrder({
            userId: user.uid,
            items: [...items],
            total: totalPrice,
            stripeSessionId: sessionId || '',
          })
          emptyCart()
          toast.success('Order placed successfully!')
        } catch (err) {
          console.error('Failed to create order:', err)
          toast.error('Payment confirmed, but failed to record order. Please contact support.')
        }
      }
    }

    finalizeOrder()
  }, [items, user, totalPrice, emptyCart, sessionId])

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-slate-950 px-4">
      <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
        
        <div className="text-5xl mb-4">🎉</div>

        <h1 className="text-3xl font-bold text-green-600 mb-3">
          Payment Successful
        </h1>

        <p className="text-slate-600 dark:text-slate-400 mb-6">
          Thank you for your purchase. Your order has been placed successfully.
        </p>

        <div className="flex flex-col gap-3">
          
          <Link to="/">
            <Button className="w-full rounded-xl">
              Continue Shopping
            </Button>
          </Link>

          <Link to="/cart">
            <Button variant="outline" className="w-full rounded-xl">
              Back to Cart
            </Button>
          </Link>

        </div>
      </div>
    </div>
  )
}