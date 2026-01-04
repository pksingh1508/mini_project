import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { CheckCircle } from 'lucide-react'

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 flex flex-col">
      <Navbar />
      
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white dark:bg-zinc-900 rounded-2xl p-8 text-center shadow-xl border border-gray-100 dark:border-zinc-800">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={32} strokeWidth={3} />
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Order Confirmed!</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-8">
            Thank you for your purchase. You've given a book a second home.
          </p>

          <Link 
            href="/search" 
            className="block w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
          >
            Continue Browsing
          </Link>
        </div>
      </div>
    </div>
  )
}
