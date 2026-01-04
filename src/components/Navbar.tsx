import { verifySession } from '@/lib/session'
import NavbarClient from './NavbarClient'

export default async function Navbar() {
  const session = await verifySession()
  // Ensure we pass a plain object that is serializable if implementation changes, 
  // currently verifySession returns a simple object which is fine for Client Props.
  return <NavbarClient session={session} />
}
