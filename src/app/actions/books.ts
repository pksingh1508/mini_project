'use server'

import { supabaseAdmin } from '@/utils/supabase/admin'
import { verifySession } from '@/lib/session'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createBook(prevState: any, formData: FormData) {
  const session = await verifySession()
  if (!session || session.role !== 'seller') {
    return { error: 'Unauthorized' }
  }

  const title = formData.get('title') as string
  const author = formData.get('author') as string
  const description = formData.get('description') as string
  const price = parseFloat(formData.get('price') as string)
  const condition = formData.get('condition') as string
  const category = formData.get('category') as string
  const image = formData.get('image') as File

  if (!title || !author || !price || !condition) {
    return { error: 'Missing required fields' }
  }

  let imageUrl = null

  if (image && image.size > 0) {
    const fileExt = image.name.split('.').pop()
    const fileName = `${session.userId}/${Date.now()}.${fileExt}`
    
    // Upload image
    const { error: uploadError } = await supabaseAdmin
      .storage
      .from('book_images')
      .upload(fileName, image, {
        contentType: image.type,
        upsert: false
      })

    if (uploadError) {
      console.error('Upload error:', uploadError)
      return { error: 'Failed to upload image' }
    }

    // Get public URL
    const { data: { publicUrl } } = supabaseAdmin
      .storage
      .from('book_images')
      .getPublicUrl(fileName)
      
    imageUrl = publicUrl
  }

  // Insert into DB
  const { error: dbError } = await supabaseAdmin
    .from('books')
    .insert({
      title,
      author,
      description,
      price,
      condition,
      category,
      image_url: imageUrl,
      seller_id: session.userId,
      status: 'available'
    })

  if (dbError) {
    console.error('DB Error:', dbError)
    return { error: 'Failed to create list' }
  }

  revalidatePath('/seller/dashboard')
  redirect('/seller/dashboard')
}

export async function deleteBook(formData: FormData) {
  const session = await verifySession()
  if (!session || session.role !== 'seller') {
    return { error: 'Unauthorized' }
  }

  const bookId = formData.get('bookId') as string

  // Security check: ensure book belongs to seller
  const { data: book } = await supabaseAdmin
    .from('books')
    .select('seller_id')
    .eq('id', bookId)
    .single()

  if (!book || book.seller_id !== session.userId) {
    return { error: 'Unauthorized to delete this book' }
  }

  await supabaseAdmin
    .from('books')
    .delete()
    .eq('id', bookId)

  revalidatePath('/seller/dashboard')
}

export async function getSellerStats(sellerId: string) {
  // Total Books
  const { count: booksCount } = await supabaseAdmin
    .from('books')
    .select('*', { count: 'exact', head: true })
    .eq('seller_id', sellerId)

  // Total Sales (completed orders for this seller's books)
  // Since we don't have a direct link in orders to seller_id without a join, let's do a join query or two steps.
  // Supabase complex joins can be done, but let's keep it simple.
  
  // Alternative: select * from orders where book_id in (select id from books where seller_id = ...)
  const { data: orders } = await supabaseAdmin
    .from('orders')
    .select(`
      amount,
      books!inner (
        seller_id
      )
    `)
    .eq('books.seller_id', sellerId)
  
  const totalRevenue = orders?.reduce((acc, order) => acc + order.amount, 0) || 0
  const totalSales = orders?.length || 0

  return {
    booksCount: booksCount || 0,
    totalSales,
    totalRevenue
  }
}
