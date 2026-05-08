// src/pages/HomePage.jsx
import { useState } from 'react'
import { useProducts } from '../hooks/useProducts'
import ProductCard from '../components/product/ProductCard'
import CategoryFilter from '../components/product/CategoryFilter'
import { ProductCardSkeleton } from '../components/common/Skeleton'
import { Search, AlertCircle } from 'lucide-react'

const HERO_PHRASES = ['Electronics', 'Clothing', 'Footwear', 'Accessories']

export default function HomePage() {
  const [category,    setCategory]    = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const { products, categories, loading, error } = useProducts(category)

  // Client-side text search on top of category filter
  const filtered = products.filter((p) =>
    p.title?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="flex-1 bg-slate-50 dark:bg-slate-950">

      {/* ── Hero banner ──────────────────────────────── */}
      <section className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700 text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Shop Everything You Love
          </h1>
          <p className="text-indigo-200 text-base sm:text-lg">
            {HERO_PHRASES.join(' · ')} — all in one place.
          </p>
          {/* Search bar */}
          <div className="mt-6 relative max-w-md mx-auto">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-300 pointer-events-none" />
            <input
              type="search"
              placeholder="Search products…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/15 backdrop-blur border border-white/25 text-white placeholder:text-indigo-200 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
            />
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* ── Category filter ──────────────────────── */}
        <div className="mb-8">
          <CategoryFilter
            categories={categories}
            active={category}
            onChange={(cat) => { setCategory(cat); setSearchQuery('') }}
          />
        </div>

        {/* ── Error state ──────────────────────────── */}
        {error && (
          <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 mb-8">
            <AlertCircle size={18} />
            <p className="text-sm">{error}</p>
          </div>
        )}

        {/* ── Product grid ─────────────────────────── */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24 space-y-3">
            <p className="text-6xl">🛒</p>
            <p className="text-lg font-semibold text-slate-600 dark:text-slate-400">No products found</p>
            <p className="text-sm text-slate-400">
              {searchQuery
                ? `No results for "${searchQuery}"`
                : 'No products in this category yet.'}
            </p>
          </div>
        ) : (
          <>
            <p className="text-sm text-slate-400 dark:text-slate-500 mb-4">
              {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  )
}
