import 'server-only'
import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

const secretKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ5eGxkdW5ubGVwY2N3cHpwbGJuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY3MDU2MzMsImV4cCI6MjA3MjI4MTYzM30.GvFEMOnUMqI-zCQgJuzk5mYeiIM8FLe5BRkMemDMRAY"
const key = new TextEncoder().encode(secretKey)

const COOKIE_NAME = 'bookify_session'

export type SessionPayload = {
  userId: string
  email: string
  role: 'buyer' | 'seller'
  expiresAt: Date
}

export async function encrypt(payload: SessionPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d') // 1 week session
    .sign(key)
}

export async function decrypt(session: string | undefined = '') {
  try {
    const { payload } = await jwtVerify(session, key, {
      algorithms: ['HS256'],
    })
    return payload as unknown as SessionPayload
  } catch (error) {
    return null
  }
}

export async function createSession(userId: string, email: string, role: 'buyer' | 'seller') {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  const session = await encrypt({ userId, email, role, expiresAt })
  const cookieStore = await cookies()

  cookieStore.set(COOKIE_NAME, session, {
    httpOnly: true,
    secure: true,
    expires: expiresAt,
    sameSite: 'lax',
    path: '/',
  })
}

export async function verifySession() {
  const cookieStore = await cookies()
  const session = cookieStore.get(COOKIE_NAME)?.value
  const payload = await decrypt(session)

  if (!session || !payload) {
    return null
  }

  return { isAuth: true, userId: payload.userId, role: payload.role, email: payload.email }
}

export async function deleteSession() {
  const cookieStore = await cookies()
  cookieStore.delete(COOKIE_NAME)
}
