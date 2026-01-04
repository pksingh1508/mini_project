'use server'

import { supabaseAdmin } from '@/utils/supabase/admin'
import { createSession, deleteSession } from '@/lib/session'
import bcrypt from 'bcryptjs'
import { redirect } from 'next/navigation'

export async function signup(prevState: any, formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const fullName = formData.get('fullName') as string
  const role = formData.get('role') as 'buyer' | 'seller'

  if (!email || !password || !fullName || !role) {
    return { error: 'Please fill in all fields' }
  }

  // Check if user exists
  const { data: existingUser } = await supabaseAdmin
    .from('auth_user')
    .select('id')
    .eq('email', email)
    .single()

  if (existingUser) {
    return { error: 'User already exists with this email' }
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10)

  // Insert user
  const { data: newUser, error } = await supabaseAdmin
    .from('auth_user')
    .insert({
      email,
      password: hashedPassword,
      full_name: fullName,
      role
    })
    .select()
    .single()

  if (error) {
    console.error('Signup error:', error)
    return { error: 'Failed to create account' }
  }

  // Create session
  await createSession(newUser.id, newUser.email, newUser.role)

  redirect(newUser.role === 'seller' ? '/seller/dashboard' : '/')
}

export async function login(prevState: any, formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) {
    return { error: 'Please fill in all fields' }
  }

  // Find user
  const { data: user, error } = await supabaseAdmin
    .from('auth_user')
    .select('*')
    .eq('email', email)
    .single()

  if (error || !user) {
    return { error: 'Invalid email or password' }
  }

  // Compare password
  const isMatch = await bcrypt.compare(password, user.password)

  if (!isMatch) {
    return { error: 'Invalid email or password' }
  }

  // Create session
  await createSession(user.id, user.email, user.role)

  redirect(user.role === 'seller' ? '/seller/dashboard' : '/')
}

export async function logout() {
  await deleteSession()
  redirect('/login')
}
