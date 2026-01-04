import Link from 'next/link'
import Navbar from '@/components/Navbar'
import BookCard from '@/components/BookCard'
import { supabaseAdmin } from '@/utils/supabase/admin'
import { ArrowRight, Book, ShieldCheck, Truck, BookOpen } from 'lucide-react'

export const revalidate = 60 // Revalidate every minute

export default async function Home() {
  const { data: recentBooks } = await supabaseAdmin
    .from('books')
    .select('*')
    .eq('status', 'available')
    .order('created_at', { ascending: false })
    .limit(8)

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-zinc-950">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
              Give books a <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600">Second Life.</span>
            </h1>
            <p className="text-xl text-gray-500 dark:text-gray-400 mb-8 max-w-2xl">
              Buy and sell pre-loved books at unbeatable prices. Join our community of readers and sustainable shoppers today.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                href="/search" 
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full shadow-lg shadow-blue-500/25 transition-all text-lg flex items-center gap-2"
              >
                Browse Books <ArrowRight size={20} />
              </Link>
              <Link 
                href="/signup" 
                className="px-8 py-4 bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-900 dark:text-white font-semibold rounded-full transition-all text-lg"
              >
                Start Selling
              </Link>
            </div>
          </div>
        </div>
        
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] bg-linear-to-bl from-blue-100/50 to-indigo-100/50 dark:from-blue-900/10 dark:to-indigo-900/10 rounded-full blur-3xl -z-10" />
      </section>

      {/* Features Stripe */}
      <section className="py-10 bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl">
                        <Book size={24} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">Huge Selection</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Thousands of titles to choose from.</p>
                    </div>
                </div>
                 <div className="flex items-center gap-4">
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-xl">
                        <ShieldCheck size={24} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">Quality Guarantee</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Every book is vetted for quality.</p>
                    </div>
                </div>
                 <div className="flex items-center gap-4">
                    <div className="p-3 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded-xl">
                        <Truck size={24} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">Fast Delivery</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Get your books in no time.</p>
                    </div>
                </div>
            </div>
         </div>
      </section>

      {/* Recent Books Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Fresh Arrivals</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">Check out the latest books listed by our community.</p>
                </div>
                <Link href="/search" className="text-blue-600 dark:text-blue-400 font-medium hover:underline flex items-center gap-1">
                    View All <ArrowRight size={16} />
                </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {recentBooks?.map((book) => (
                    <BookCard key={book.id} book={book} />
                ))}
                {(!recentBooks || recentBooks.length === 0) && (
                    <div className="col-span-full py-12 text-center text-gray-500">
                        No books available at the moment.
                    </div>
                )}
            </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-white dark:bg-zinc-900 border-t border-gray-200 dark:border-zinc-800 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
                <div className="bg-blue-600 text-white p-1.5 rounded-lg">
                  <BookOpen size={20} strokeWidth={2.5} />
                </div>
                <span className="text-xl font-bold text-gray-900 dark:text-white">Bookify</span>
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
                &copy; {new Date().getFullYear()} Bookify. All rights reserved.
            </div>
        </div>
      </footer>
    </div>
  )
}
