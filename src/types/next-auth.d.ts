import type { DefaultSession, DefaultUser, User } from "next-auth"
import type { DefaultJWT } from "next-auth/jwt"
import type { AuthPendingSignoutReason } from "@/types/auth"

type NextAuthUserFields = Pick<User, "id"> & Omit<User, keyof DefaultUser>

declare module "next-auth" {
  interface User {
    id: string
    username: string
    role: string
    khoa_phong?: string | null
    don_vi?: string | number | null
    current_don_vi?: number | null
    dia_ban_id?: string | number | null
    dia_ban_ma?: string | null
    full_name?: string | null
    auth_mode?: string | null
  }

  interface Session {
    pending_signout_reason?: AuthPendingSignoutReason | null
    user: NextAuthUserFields & DefaultSession["user"]
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT, Partial<NextAuthUserFields> {
    loginTime?: number
    lastRefreshAt?: number
    lastRefreshAttemptAt?: number
    pending_signout_reason?: AuthPendingSignoutReason | null
  }
}
