'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search, ShoppingBag, BookOpen, LogOut, Menu, X, LayoutDashboard } from 'lucide-react'
import { logout } from '@/app/actions/auth'
import { useRouter } from 'next/navigation'

type SessionPayload = {
  userId: string
  email: string
  role: 'buyer' | 'seller'
}

export default function NavbarClient({ session }: { session: SessionPayload | null }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const router = useRouter()

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      const formData = new FormData(e.currentTarget)
      const query = formData.get('q')
      router.push(`/search?q=${query}`)
      setIsMenuOpen(false)
  }

  return (
    <nav className="sticky top-0 z-50 w-full">
      {/* Navbar Background Layer - distinct to avoid 'backdrop-blur' trapping fixed children */}
      <div className="absolute inset-0 h-16 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-gray-200 dark:border-zinc-800" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
            <div className="bg-blue-600 text-white p-1.5 rounded-lg">
              <BookOpen size={20} strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-blue-600 to-indigo-600">
              Bookify
            </span>
          </Link>

          {/* Desktop Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                name="q"
                className="block w-full pl-10 pr-3 py-2 border border-gray-200 dark:border-zinc-700 rounded-full leading-5 bg-gray-50 dark:bg-zinc-900 text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-hidden focus:bg-white dark:focus:bg-zinc-950 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 sm:text-sm transition-all"
                placeholder="Search for books, authors..."
              />
            </form>
          </div>

          {/* Desktop Right Links */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/search" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium">
              Browse
            </Link>

            {session ? (
              <div className="flex items-center gap-4">
                {session.role === 'seller' ? (
                  <Link 
                    href="/seller/dashboard"
                    className="px-4 py-2 text-sm font-medium text-white bg-gray-900 dark:bg-white dark:text-black rounded-full hover:opacity-90 transition-opacity"
                  >
                    Seller Dashboard
                  </Link>
                ) : (
                  <>
                     <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Hi, {session.email?.split('@')[0]}
                    </span>
                    <Link 
                      href="/orders" 
                      className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      title="My Orders"
                    >
                      <ShoppingBag size={20} />
                    </Link>
                    <form action={logout}>
                      <button className="text-gray-500 hover:text-red-600 transition-colors" title="Sign Out">
                        <LogOut size={20} />
                      </button>
                    </form>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link 
                  href="/login"
                  className="text-gray-700 dark:text-gray-300 hover:text-blue-600 font-medium text-sm"
                >
                  Log in
                </Link>
                <Link 
                  href="/signup"
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-500/25 transition-all"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center">
            <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg transition-colors z-50"
            >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 top-16 bg-white dark:bg-zinc-950 z-40 md:hidden animate-in fade-in slide-in-from-top-5 duration-200 border-t border-gray-100 dark:border-zinc-800 flex flex-col">
            <div className="p-4 space-y-6 overflow-y-auto flex-1">
                {/* Mobile Search */}
                <form onSubmit={handleSearch} className="relative w-full">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        name="q"
                        className="block w-full pl-10 pr-3 py-3 border border-gray-200 dark:border-zinc-700 rounded-xl leading-5 bg-gray-50 dark:bg-zinc-900 text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-hidden focus:bg-white dark:focus:bg-zinc-950 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                        placeholder="Search for books..."
                    />
                </form>

                {/* Mobile Links */}
                <div className="space-y-2">
                    <Link 
                        href="/search" 
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-zinc-900 text-gray-700 dark:text-gray-300 font-medium transition-colors"
                    >
                        <Search size={20} />
                        Browse Books
                    </Link>
                    
                    {session && session.role === 'buyer' && (
                        <Link 
                            href="/orders" 
                            onClick={() => setIsMenuOpen(false)}
                            className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-zinc-900 text-gray-700 dark:text-gray-300 font-medium transition-colors"
                        >
                            <ShoppingBag size={20} />
                            My Orders
                        </Link>
                    )}

                    {session && session.role === 'seller' && (
                         <Link 
                            href="/seller/dashboard" 
                            onClick={() => setIsMenuOpen(false)}
                            className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-zinc-900 text-gray-700 dark:text-gray-300 font-medium transition-colors"
                        >
                            <LayoutDashboard size={20} />
                            Seller Dashboard
                        </Link>
                    )}
                </div>

                <div className="pt-6 border-t border-gray-100 dark:border-zinc-800">
                    {session ? (
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 px-3">
                                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold">
                                    {session.email?.[0]?.toUpperCase()}
                                </div>
                                <div className="text-sm">
                                    <p className="font-semibold text-gray-900 dark:text-white">{session.email}</p>
                                    <p className="text-gray-500 capitalize">{session.role} Account</p>
                                </div>
                            </div>
                            <form action={logout} className="block">
                                <button className="w-full flex items-center justify-center gap-2 p-3 text-red-600 bg-red-50 dark:bg-red-900/10 rounded-xl font-medium hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors">
                                    <LogOut size={18} />
                                    Sign Out
                                </button>
                            </form>
                        </div>
                    ) : (
                         <div className="grid grid-cols-2 gap-4">
                            <Link 
                                href="/login"
                                onClick={() => setIsMenuOpen(false)}
                                className="flex items-center justify-center py-3 text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-zinc-800 rounded-xl font-semibold hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors"
                            >
                                Log in
                            </Link>
                            <Link 
                                href="/signup"
                                onClick={() => setIsMenuOpen(false)}
                                className="flex items-center justify-center py-3 text-white bg-blue-600 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/25"
                            >
                                Sign up
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
      )}
    </nav>
  )
}
