import type { Session } from "next-auth"
import type { AuthUser } from "./types"

type Assert<T extends true> = T

type AuthUserHasName = "name" extends keyof AuthUser ? true : false
type AuthUserHasEmail = "email" extends keyof AuthUser ? true : false
type AuthUserHasImage = "image" extends keyof AuthUser ? true : false
type AuthUserHasAuthMode = "auth_mode" extends keyof AuthUser ? true : false
type SessionUserHasAuthMode = "auth_mode" extends keyof Session["user"] ? true : false

export type RepairRequestsAuthUserAssertions = {
  authUserHasName: Assert<AuthUserHasName>
  authUserHasEmail: Assert<AuthUserHasEmail>
  authUserHasImage: Assert<AuthUserHasImage>
  authUserHasAuthMode: Assert<AuthUserHasAuthMode>
  sessionUserHasAuthMode: Assert<SessionUserHasAuthMode>
}
