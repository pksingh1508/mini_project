import Link from 'next/link'
import { Heart } from 'lucide-react'

interface Book {
  id: number
  title: string
  author: string
  price: number
  image_url: string | null
  condition: string
  category: string
}

export default function BookCard({ book }: { book: Book }) {
  return (
    <div className="group bg-white dark:bg-zinc-900 rounded-xl border border-gray-100 dark:border-zinc-800 overflow-hidden hover:shadow-xl hover:shadow-gray-200/50 dark:hover:shadow-black/50 transition-all duration-300 relative">
      <Link href={`/books/${book.id}`} className="block">
        <div className="aspect-[2/3] relative overflow-hidden bg-gray-100 dark:bg-zinc-800">
            {book.image_url ? (
                <img 
                    src={book.image_url} 
                    alt={book.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
            ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                    No Image
                </div>
            )}
            
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 bg-white/90 dark:bg-black/80 rounded-full shadow-xs hover:text-red-500 transition-colors">
                    <Heart size={18} />
                </button>
            </div>
            
             <div className="absolute top-3 left-3">
                <span className="px-2 py-1 bg-black/60 backdrop-blur-xs text-white text-xs font-medium rounded-md capitalize">
                    {book.condition}
                </span>
            </div>
        </div>
        
        <div className="p-4">
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-1">{book.category || 'General'}</p>
            <h3 className="font-bold text-gray-900 dark:text-white line-clamp-1 mb-1 group-hover:text-blue-600 transition-colors">{book.title}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{book.author}</p>
            
            <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-gray-900 dark:text-white">${book.price}</span>
            </div>
        </div>
      </Link>
    </div>
  )
}
