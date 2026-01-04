import Link from 'next/link'
import { verifySession } from '@/lib/session'
import { supabaseAdmin } from '@/utils/supabase/admin'
import Navbar from '@/components/Navbar'
import { Package, ArrowRight, Calendar, DollarSign, Book } from 'lucide-react'
import { redirect } from 'next/navigation'

export default async function OrdersPage() {
  const session = await verifySession()

  if (!session) {
    redirect('/login')
  }

  // Fetch orders with book details
  // Note: Standard Supabase join syntax: book:books(...)
  const { data: orders } = await supabaseAdmin
    .from('orders')
    .select(`
      *,
      book:books (
        title,
        image_url,
        author
      )
    `)
    .eq('buyer_id', session.userId)
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Orders</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Track and view your purchase history.</p>
        </div>

        <div className="space-y-6">
          {orders?.map((order) => {
            // Check if book exists (it should, but just in case of integrity issues)
            const book = order.book as any

            return (
              <div 
                key={order.id} 
                className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col sm:flex-row gap-6">
                  {/* Book Image */}
                  <div className="sm:w-32 sm:h-32 shrink-0 bg-gray-100 dark:bg-zinc-800 rounded-lg overflow-hidden flex items-center justify-center">
                    {book?.image_url ? (
                      <img 
                        src={book.image_url} 
                        alt={book?.title || 'Book Cover'} 
                        className="w-full h-full object-cover" 
                      />
                    ) : (
                      <Book className="text-gray-400" size={32} />
                    )}
                  </div>

                  {/* Order Details */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                       <div>
                         <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                            {book?.title || 'Unknown Book'}
                         </h3>
                         <p className="text-gray-500 dark:text-gray-400 text-sm">by {book?.author || 'Unknown Author'}</p>
                       </div>
                       <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                          {order.status}
                       </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-6 mt-6 text-sm text-gray-500 dark:text-gray-400">
                        <div className="flex items-center gap-2">
                            <Calendar size={16} />
                            <span>Ordered on {new Date(order.created_at).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <DollarSign size={16} />
                            <span className="font-semibold text-gray-900 dark:text-white text-lg">${order.amount}</span>
                        </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}

          {(!orders || orders.length === 0) && (
            <div className="text-center py-20 bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800">
                <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Package size={32} />
                </div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No orders yet</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6">Start exploring books to give them a second home.</p>
                <Link 
                    href="/search"
                    className="inline-flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium"
                >
                    Browse Books <ArrowRight size={18} />
                </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
