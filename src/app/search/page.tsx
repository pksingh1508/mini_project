import Navbar from '@/components/Navbar'
import BookCard from '@/components/BookCard'
import { supabaseAdmin } from '@/utils/supabase/admin'
import { Filter } from 'lucide-react'

// Force dynamic to handle search params
export const dynamic = 'force-dynamic'

type SearchProps = {
  searchParams: {
    q?: string
    category?: string
    minPrice?: string
    maxPrice?: string
    condition?: string
  }
}

export default async function SearchPage({ searchParams }: SearchProps) {
  const query = (await searchParams).q || ''
  const category = (await searchParams).category || ''
  const minPrice = (await searchParams).minPrice
  const maxPrice = (await searchParams).maxPrice
  const condition = (await searchParams).condition

  let dbQuery = supabaseAdmin
    .from('books')
    .select('*')
    .eq('status', 'available')
  
  if (query) {
    dbQuery = dbQuery.ilike('title', `%${query}%`)
  }
  
  if (category) {
    dbQuery = dbQuery.ilike('category', `%${category}%`)
  }

  if (minPrice) {
    dbQuery = dbQuery.gte('price', minPrice)
  }

  if (maxPrice) {
    dbQuery = dbQuery.lte('price', maxPrice)
  }

  if (condition) {
    dbQuery = dbQuery.eq('condition', condition)
  }

  const { data: books } = await dbQuery.order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full md:w-64 shrink-0 space-y-8">
            <div className="flex items-center gap-2 mb-4">
               <Filter size={20} className="text-gray-500" />
               <h2 className="font-semibold text-gray-900 dark:text-white">Filters</h2>
            </div>
            
            <form className="space-y-6">
                {/* Search Input Persist */}
                <input type="hidden" name="q" value={query} />

                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
                    <input 
                        type="text" 
                        name="category" 
                        defaultValue={category}
                        placeholder="e.g. Fiction" 
                        className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:ring-2 focus:ring-blue-500 outline-hidden"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Price Range</label>
                    <div className="flex gap-2">
                         <input 
                            type="number" 
                            name="minPrice" 
                            defaultValue={minPrice}
                            placeholder="Min" 
                            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:ring-2 focus:ring-blue-500 outline-hidden"
                        />
                         <input 
                            type="number" 
                            name="maxPrice" 
                            defaultValue={maxPrice}
                            placeholder="Max" 
                            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:ring-2 focus:ring-blue-500 outline-hidden"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Condition</label>
                    <select 
                        name="condition" 
                        defaultValue={condition || ''}
                        className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:ring-2 focus:ring-blue-500 outline-hidden"
                    >
                        <option value="">Any Condition</option>
                        <option value="new">New</option>
                        <option value="like_new">Like New</option>
                        <option value="good">Good</option>
                        <option value="fair">Fair</option>
                        <option value="poor">Poor</option>
                    </select>
                </div>

                <button type="submit" className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
                    Apply Filters
                </button>
                 <a href="/search" className="block text-center text-sm text-gray-500 hover:text-gray-900 dark:hover:text-white mt-2">
                    Clear All
                </a>
            </form>
          </aside>

          {/* Results Grid */}
          <main className="flex-1">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {query ? `Results for "${query}"` : 'All Books'}
                </h1>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Showing {books?.length || 0} books
                </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                 {books?.map((book) => (
                    <BookCard key={book.id} book={book} />
                ))}
            </div>

             {(!books || books.length === 0) && (
                <div className="text-center py-20 bg-white dark:bg-zinc-900 rounded-2xl border border-gray-200 dark:border-zinc-800">
                    <p className="text-gray-500 dark:text-gray-400">No books found matching your criteria.</p>
                </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
