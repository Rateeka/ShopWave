// src/pages/NotFoundPage.jsx
import { Link } from 'react-router-dom'
import Button from '../components/common/Button'

export default function NotFoundPage() {
  return (
    <div className="flex-1 bg-slate-50 dark:bg-slate-950 flex items-center justify-center px-4">
      <div className="text-center space-y-4">
        <p className="text-8xl font-black text-indigo-100 dark:text-indigo-900">404</p>
        <h1 className="text-2xl font-bold text-slate-700 dark:text-slate-300">Page not found</h1>
        <p className="text-slate-400 text-sm">The page you're looking for doesn't exist.</p>
        <Link to="/"><Button>Go Home</Button></Link>
      </div>
    </div>
  )
}
