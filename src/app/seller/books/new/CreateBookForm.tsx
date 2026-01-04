'use client'

import { useActionState, useState } from 'react'
import { createBook } from '@/app/actions/books'
import { Upload, Loader2, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const initialState = {
  error: '',
}

export default function CreateBookForm() {
  const [state, action, isPending] = useActionState(createBook, initialState)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setPreviewUrl(url)
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <Link 
          href="/seller/dashboard"
          className="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white flex items-center gap-1 mb-2"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">List a New Book</h1>
        <p className="text-gray-500 dark:text-gray-400">Fill in the details to list your book for sale.</p>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-xs overflow-hidden">
        <form action={action} className="p-6 md:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-full">
               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Book Cover Image
              </label>
              <div className="border-2 border-dashed border-gray-300 dark:border-zinc-700 rounded-xl p-8 hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-colors text-center relative">
                <input 
                  type="file" 
                  name="image" 
                  accept="image/*" 
                  onChange={handleImageChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                
                {previewUrl ? (
                  <div className="relative h-64 w-full flex justify-center">
                    <img src={previewUrl} alt="Preview" className="h-full object-contain rounded-md" />
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-4">
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full mb-3">
                      <Upload size={24} />
                    </div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Click to upload image</p>
                    <p className="text-xs text-gray-500 mt-1">PNG, JPG, up to 5MB</p>
                  </div>
                )}
              </div>
            </div>

            <div className="col-span-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Book Title</label>
              <input type="text" name="title" required placeholder="e.g. The Great Gatsby" className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-hidden" />
            </div>

            <div className="col-span-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Author</label>
              <input type="text" name="author" required placeholder="e.g. F. Scott Fitzgerald" className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-hidden" />
            </div>

            <div className="col-span-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category / Genre</label>
              <input type="text" name="category" placeholder="e.g. Fiction" className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-hidden" />
            </div>

            <div className="col-span-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Price ($)</label>
              <input type="number" name="price" required min="0" step="0.01" placeholder="0.00" className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-hidden" />
            </div>

            <div className="col-span-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Condition</label>
              <select name="condition" defaultValue="good" required className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-hidden">
                <option value="new">New</option>
                <option value="like_new">Like New</option>
                <option value="good">Good</option>
                <option value="fair">Fair</option>
                <option value="poor">Poor</option>
              </select>
            </div>

            <div className="col-span-full">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
              <textarea name="description" rows={4} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-hidden" placeholder="Describe the condition and content of the book..."></textarea>
            </div>
          </div>

          {state?.error && (
            <div className="text-red-500 text-sm bg-red-50 dark:bg-red-900/10 p-3 rounded-lg">
              {state.error}
            </div>
          )}

          <div className="flex items-center gap-4 pt-4 border-t border-gray-100 dark:border-zinc-800">
             <Link 
              href="/seller/dashboard"
              className="px-6 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-zinc-800 border border-gray-300 dark:border-zinc-700 rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isPending}
              className="flex-1 px-6 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors flex items-center justify-center gap-2"
            >
              {isPending ? <Loader2 className="animate-spin" size={18} /> : 'List Book'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
