'use server'

import { supabaseAdmin } from '@/utils/supabase/admin'
import { verifySession } from '@/lib/session'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function buyBook(bookId: number, price: number) {
  const session = await verifySession()
  
  if (!session) {
    redirect('/login')
  }

  // 1. Check if book is still available
  const { data: book } = await supabaseAdmin
    .from('books')
    .select('status')
    .eq('id', bookId)
    .single()

  if (!book || book.status !== 'available') {
    return { error: 'Book is no longer available' }
  }

  // 2. Create Order
  const { error: orderError } = await supabaseAdmin
    .from('orders')
    .insert({
      buyer_id: session.userId,
      book_id: bookId,
      amount: price,
      status: 'completed'
    })

  if (orderError) {
    console.error('Order creation failed:', orderError)
    return { error: 'Failed to process order' }
  }

  // 3. Mark book as sold
  const { error: updateError } = await supabaseAdmin
    .from('books')
    .update({ status: 'sold' })
    .eq('id', bookId)

  if (updateError) {
    // In a real app, we might want to rollback the order here
    console.error('Failed to update book status:', updateError)
    return { error: 'System error during checkout' }
  }

  revalidatePath('/')
  revalidatePath(`/books/${bookId}`)
  redirect('/orders/success')
}
