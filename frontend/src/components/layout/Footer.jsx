// src/components/layout/Footer.jsx
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <p className="font-bold text-lg text-indigo-600 dark:text-indigo-400 mb-2">🛍️ ShopWave</p>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Your modern e-commerce destination. Quality products, fast delivery, great prices.
            </p>
          </div>
          <div>
            <p className="font-semibold text-slate-700 dark:text-slate-300 mb-3 text-sm uppercase tracking-wide">Shop</p>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li><Link to="/" className="hover:text-indigo-600 transition-colors">All Products</Link></li>
              <li><Link to="/cart" className="hover:text-indigo-600 transition-colors">Cart</Link></li>
              <li><Link to="/orders" className="hover:text-indigo-600 transition-colors">Orders</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-slate-700 dark:text-slate-300 mb-3 text-sm uppercase tracking-wide">Account</p>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li><Link to="/profile" className="hover:text-indigo-600 transition-colors">Profile</Link></li>
              <li><Link to="/login"   className="hover:text-indigo-600 transition-colors">Login</Link></li>
              <li><Link to="/signup"  className="hover:text-indigo-600 transition-colors">Sign Up</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-400 dark:text-slate-600">
          © {new Date().getFullYear()} ShopWave. Built with React, Firebase & Stripe.
        </div>
      </div>
    </footer>
  )
}
