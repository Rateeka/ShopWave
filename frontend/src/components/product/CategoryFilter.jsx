// src/components/product/CategoryFilter.jsx
import { cn, titleCase } from '../../utils/helpers'

export default function CategoryFilter({ categories, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={cn(
            'px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-150',
            active === cat
              ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400 hover:text-indigo-600'
          )}
        >
          {cat === 'all' ? 'All Products' : titleCase(cat)}
        </button>
      ))}
    </div>
  )
}
