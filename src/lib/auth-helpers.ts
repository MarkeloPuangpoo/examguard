import { auth } from "@/lib/auth"

export type AuthenticatedUser = {
  id: string;
  name?: string | null;
  email?: string | null;
  role: string;
}

export async function getCurrentUser(): Promise<AuthenticatedUser | undefined> {
  const session = await auth()
  if (!session?.user || !(session.user as any).id) return undefined;
  
  const u = session.user as any;
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
  }
}

export async function requireAuth(): Promise<AuthenticatedUser> {
  const user = await getCurrentUser()
  if (!user || !user.id) {
    throw new Error("Unauthorized")
  }
  return {
    id: user.id as string,
    name: user.name,
    email: user.email,
    role: user.role as string
  }
}

export async function requireRole(role: string): Promise<AuthenticatedUser> {
  const user = await requireAuth()
  if (user.role !== role) {
    throw new Error("Forbidden")
  }
  return user
}
