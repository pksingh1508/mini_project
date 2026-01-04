import Link from "next/link"
import { LayoutDashboard, PlusCircle, Book, LogOut, Package } from 'lucide-react'
import { logout } from "@/app/actions/auth"
import { verifySession } from "@/lib/session"
import { redirect } from "next/navigation"

export default async function SellerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await verifySession()
  
  // Double check authorization (middleware handles it too, but safe to be sure)
  if (!session || session.role !== 'seller') {
    redirect('/login')
  }

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-zinc-950">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-zinc-900 border-r border-gray-200 dark:border-zinc-800 hidden md:flex flex-col">
        <div className="p-6 border-b border-gray-200 dark:border-zinc-800">
          <Link href="/" className="text-2xl font-bold bg-clip-text text-transparent bg-linear-to-r from-blue-600 to-indigo-600">
            Bookify<span className="text-gray-500 dark:text-gray-400 text-sm font-normal ml-1">Seller</span>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <Link 
            href="/seller/dashboard" 
            className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>
          <Link 
            href="/seller/books/new" 
            className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
          >
            <PlusCircle size={20} />
            Add New Book
          </Link>
          <Link 
             href="/seller/dashboard" // For now pointing to dashboard as "My Books" list is there
             className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
          >
            <Book size={20} />
            My Books
          </Link>
          <div className="px-4 pt-4 pb-2">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Account</p>
          </div>
          <form action={logout}>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors">
              <LogOut size={20} />
              Sign Out
            </button>
          </form>
        </nav>
        
        <div className="p-4 border-t border-gray-200 dark:border-zinc-800">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold">
              S
            </div>
            <div className="text-sm">
              <p className="font-medium text-gray-900 dark:text-white">Seller Account</p>
              <p className="text-xs text-gray-500 truncate">Managed by You</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Header (visible only on small screens) */}
      <div className="md:hidden fixed top-0 w-full bg-white dark:bg-zinc-900 border-b border-gray-200 z-50 p-4 flex justify-between items-center">
        <span className="font-bold text-xl">Bookify Seller</span>
        {/* Mobile menu toggle could go here */}
      </div>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto mt-16 md:mt-0">
        {children}
      </main>
    </div>
  )
}
