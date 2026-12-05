import type { UrlDocumentFormProps } from "./url-documents/UrlDocumentForm"
import type { UrlDocumentItem, UrlDocumentListProps } from "./url-documents/UrlDocumentList"
import type { ParsedAbsoluteUrl } from "./url-documents/url-document-utils"
import type { JSX } from "react"

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

type AllowedDocumentUrl = ParsedAbsoluteUrl & { protocol: "http:" | "https:" }
type ParseAbsoluteUrl = typeof import("./url-documents/url-document-utils").parseAbsoluteUrl
type IsAllowedDocumentUrl = typeof import("./url-documents/url-document-utils").isAllowedDocumentUrl
type UrlDocumentForm = typeof import("./url-documents/UrlDocumentForm").UrlDocumentForm
type UrlDocumentList = typeof import("./url-documents/UrlDocumentList").UrlDocumentList

export type UrlDocumentsAssertions = {
  parsedAbsoluteUrl: Assert<
    Equal<
      ParsedAbsoluteUrl,
      Readonly<{
        raw: string
        protocol: string
      }>
    >
  >
  parseAbsoluteUrl: Assert<Equal<ParseAbsoluteUrl, (value: string) => ParsedAbsoluteUrl | null>>
  isAllowedDocumentUrl: Assert<
    Equal<IsAllowedDocumentUrl, (parsed: ParsedAbsoluteUrl | null) => parsed is AllowedDocumentUrl>
  >
  urlDocumentFormProps: Assert<
    Equal<
      UrlDocumentFormProps,
      {
        name: string
        url: string
        onNameChange: (value: string) => void
        onUrlChange: (value: string) => void
        onSubmit: () => void | Promise<void>
        isPending?: boolean
        disabled?: boolean
        validationError?: string | null
        submitLabel?: string
      }
    >
  >
  urlDocumentForm: Assert<Equal<UrlDocumentForm, (props: UrlDocumentFormProps) => JSX.Element>>
  urlDocumentItem: Assert<
    Equal<
      UrlDocumentItem,
      {
        id: string
        name: string
        url: string
      }
    >
  >
  urlDocumentListProps: Assert<
    Equal<
      UrlDocumentListProps,
      {
        items: readonly UrlDocumentItem[]
        isLoading: boolean
        onDelete?: (id: string) => void
        deletingId?: string | null
        disabled?: boolean
        emptyMessage?: string
      }
    >
  >
  urlDocumentList: Assert<Equal<UrlDocumentList, (props: UrlDocumentListProps) => JSX.Element>>
}
