import type { Session, User } from "next-auth"
import type { JWT } from "next-auth/jwt"
import type { AuthPendingSignoutReason } from "@/types/auth"

type Assert<T extends true> = T

type UserHasId = Pick<User, "id"> extends { id: string } ? true : false
type UserHasUsername = Pick<User, "username"> extends { username: string } ? true : false
type UserHasRole = Pick<User, "role"> extends { role: string } ? true : false
type UserHasKhoaPhong =
  Pick<User, "khoa_phong"> extends { khoa_phong?: string | null } ? true : false
type UserHasDonVi = Pick<User, "don_vi"> extends { don_vi?: string | number | null } ? true : false
type UserHasCurrentDonVi =
  Pick<User, "current_don_vi"> extends { current_don_vi?: number | null } ? true : false
type UserHasDiaBanId =
  Pick<User, "dia_ban_id"> extends { dia_ban_id?: string | number | null } ? true : false
type UserHasDiaBanMa =
  Pick<User, "dia_ban_ma"> extends { dia_ban_ma?: string | null } ? true : false
type UserHasFullName = Pick<User, "full_name"> extends { full_name?: string | null } ? true : false
type UserHasAuthMode = Pick<User, "auth_mode"> extends { auth_mode?: string | null } ? true : false

type SessionUser = Session["user"]
type SessionUserHasId = Pick<SessionUser, "id"> extends { id: string } ? true : false
type SessionUserHasUsername =
  Pick<SessionUser, "username"> extends { username: string } ? true : false
type SessionUserHasRole = Pick<SessionUser, "role"> extends { role: string } ? true : false
type SessionUserHasKhoaPhong =
  Pick<SessionUser, "khoa_phong"> extends { khoa_phong?: string | null } ? true : false
type SessionUserHasDonVi =
  Pick<SessionUser, "don_vi"> extends { don_vi?: string | number | null } ? true : false
type SessionUserHasCurrentDonVi =
  Pick<SessionUser, "current_don_vi"> extends { current_don_vi?: number | null } ? true : false
type SessionUserHasDiaBanId =
  Pick<SessionUser, "dia_ban_id"> extends { dia_ban_id?: string | number | null } ? true : false
type SessionUserHasDiaBanMa =
  Pick<SessionUser, "dia_ban_ma"> extends { dia_ban_ma?: string | null } ? true : false
type SessionUserHasFullName =
  Pick<SessionUser, "full_name"> extends { full_name?: string | null } ? true : false
type SessionUserHasAuthMode =
  Pick<SessionUser, "auth_mode"> extends { auth_mode?: string | null } ? true : false
type SessionHasPendingSignoutReason =
  Pick<Session, "pending_signout_reason"> extends {
    pending_signout_reason?: AuthPendingSignoutReason | null
  }
    ? true
    : false

type JwtHasId = Pick<JWT, "id"> extends { id?: string } ? true : false
type JwtHasUsername = Pick<JWT, "username"> extends { username?: string } ? true : false
type JwtHasRole = Pick<JWT, "role"> extends { role?: string } ? true : false
type JwtHasKhoaPhong = Pick<JWT, "khoa_phong"> extends { khoa_phong?: string | null } ? true : false
type JwtHasDonVi = Pick<JWT, "don_vi"> extends { don_vi?: string | number | null } ? true : false
type JwtHasCurrentDonVi =
  Pick<JWT, "current_don_vi"> extends { current_don_vi?: number | null } ? true : false
type JwtHasDiaBanId =
  Pick<JWT, "dia_ban_id"> extends { dia_ban_id?: string | number | null } ? true : false
type JwtHasDiaBanMa = Pick<JWT, "dia_ban_ma"> extends { dia_ban_ma?: string | null } ? true : false
type JwtHasFullName = Pick<JWT, "full_name"> extends { full_name?: string | null } ? true : false
type JwtHasAuthMode = Pick<JWT, "auth_mode"> extends { auth_mode?: string | null } ? true : false
type JwtHasLoginTime = Pick<JWT, "loginTime"> extends { loginTime?: number } ? true : false
type JwtHasLastRefreshAt =
  Pick<JWT, "lastRefreshAt"> extends { lastRefreshAt?: number } ? true : false
type JwtHasPendingSignoutReason =
  Pick<JWT, "pending_signout_reason"> extends {
    pending_signout_reason?: AuthPendingSignoutReason | null
  }
    ? true
    : false

export type NextAuthTypingAssertions = {
  userHasId: Assert<UserHasId>
  userHasUsername: Assert<UserHasUsername>
  userHasRole: Assert<UserHasRole>
  userHasKhoaPhong: Assert<UserHasKhoaPhong>
  userHasDonVi: Assert<UserHasDonVi>
  userHasCurrentDonVi: Assert<UserHasCurrentDonVi>
  userHasDiaBanId: Assert<UserHasDiaBanId>
  userHasDiaBanMa: Assert<UserHasDiaBanMa>
  userHasFullName: Assert<UserHasFullName>
  userHasAuthMode: Assert<UserHasAuthMode>

  sessionUserHasId: Assert<SessionUserHasId>
  sessionUserHasUsername: Assert<SessionUserHasUsername>
  sessionUserHasRole: Assert<SessionUserHasRole>
  sessionUserHasKhoaPhong: Assert<SessionUserHasKhoaPhong>
  sessionUserHasDonVi: Assert<SessionUserHasDonVi>
  sessionUserHasCurrentDonVi: Assert<SessionUserHasCurrentDonVi>
  sessionUserHasDiaBanId: Assert<SessionUserHasDiaBanId>
  sessionUserHasDiaBanMa: Assert<SessionUserHasDiaBanMa>
  sessionUserHasFullName: Assert<SessionUserHasFullName>
  sessionUserHasAuthMode: Assert<SessionUserHasAuthMode>
  sessionHasPendingSignoutReason: Assert<SessionHasPendingSignoutReason>

  jwtHasId: Assert<JwtHasId>
  jwtHasUsername: Assert<JwtHasUsername>
  jwtHasRole: Assert<JwtHasRole>
  jwtHasKhoaPhong: Assert<JwtHasKhoaPhong>
  jwtHasDonVi: Assert<JwtHasDonVi>
  jwtHasCurrentDonVi: Assert<JwtHasCurrentDonVi>
  jwtHasDiaBanId: Assert<JwtHasDiaBanId>
  jwtHasDiaBanMa: Assert<JwtHasDiaBanMa>
  jwtHasFullName: Assert<JwtHasFullName>
  jwtHasAuthMode: Assert<JwtHasAuthMode>
  jwtHasLoginTime: Assert<JwtHasLoginTime>
  jwtHasLastRefreshAt: Assert<JwtHasLastRefreshAt>
  jwtHasPendingSignoutReason: Assert<JwtHasPendingSignoutReason>
}
