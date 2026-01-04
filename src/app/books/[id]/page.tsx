import Navbar from '@/components/Navbar'
import { supabaseAdmin } from '@/utils/supabase/admin'
import { notFound } from 'next/navigation'
import { ArrowLeft, User, Shield, Tag } from 'lucide-react'
import Link from 'next/link'
import BuyButton from './BuyButton'

export default async function BookDetailPage({ params }: { params: { id: string } }) {
  const { id } = await params
  
  const { data: book } = await supabaseAdmin
    .from('books')
    .select('*, seller:seller_id(full_name, email)') // Join fetch seller info if possible. 
    // Note: Supabase JS joins work if foreign keys are detected. 
    // Since we manually created tables, we need to ensure the foreign key is set up correctly in the previous steps.
    // In our create schema, `seller_id` references `auth_user(id)`.
    // However, the query syntax `seller:seller_id(...)` depends on the relationship name.
    // If auto-detection fails, we might need two queries or explicit join.
    // Let's try standard syntax first. If it fails, I'll fix it.
    .eq('id', id)
    .single()

  if (!book) {
    notFound()
  }

  // Fallback for seller name if join fails (unlikely if setup is correct, but safe)
  const sellerName = book.seller?.full_name || 'Unknown Seller'

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950">
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link href="/search" className="inline-flex items-center text-gray-500 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft size={20} className="mr-2" />
          Back to Browse
        </Link>

        <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-zinc-800">
          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* Image Side */}
            <div className="bg-gray-100 dark:bg-zinc-800 p-8 flex items-center justify-center min-h-[500px]">
              {book.image_url ? (
                <img 
                  src={book.image_url} 
                  alt={book.title} 
                  className="max-h-[500px] w-auto object-contain shadow-2xl rounded-lg"
                />
              ) : (
                <span className="text-gray-400 text-lg">No Image Available</span>
              )}
            </div>

            {/* Info Side */}
            <div className="p-8 md:p-12 flex flex-col h-full">
              <div className="mb-auto">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-xs font-semibold uppercase tracking-wide">
                    {book.category || 'General'}
                  </span>
                  <span className="px-3 py-1 bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-gray-300 rounded-full text-xs font-semibold uppercase tracking-wide">
                    {book.condition.replace('_', ' ')}
                  </span>
                </div>

                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">
                  {book.title}
                </h1>
                <p className="text-xl text-gray-500 dark:text-gray-400 mb-6">
                  by <span className="text-gray-900 dark:text-white font-medium">{book.author}</span>
                </p>

                <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 mb-8">
                  <p>{book.description || 'No description provided.'}</p>
                </div>
                
                <div className="flex items-center gap-4 py-6 border-t border-gray-100 dark:border-zinc-800">
                   <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center justify-center text-gray-500">
                      <User size={24} />
                   </div>
                   <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Sold by</p>
                      <p className="font-medium text-gray-900 dark:text-white">{sellerName}</p>
                   </div>
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-gray-100 dark:border-zinc-800">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Price</p>
                    <p className="text-4xl font-bold text-gray-900 dark:text-white">${book.price}</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  {book.status === 'available' ? (
                     <BuyButton bookId={book.id} price={book.price} />
                  ) : (
                    <button disabled className="flex-1 w-full bg-gray-200 dark:bg-zinc-800 text-gray-500 font-semibold py-4 px-8 rounded-xl cursor-not-allowed">
                        Sold Out
                    </button>
                  )}
                </div>
                 <p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center gap-1">
                    <Shield size={12} /> Secure Transaction
                 </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
