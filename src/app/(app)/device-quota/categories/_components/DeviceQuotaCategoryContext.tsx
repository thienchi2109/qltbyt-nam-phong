"use client"

import * as React from "react"
import { useQuery, useQueryClient } from "@tanstack/react-query"

import { useToast } from "@/hooks/use-toast"
import { callRpc } from "@/lib/rpc-client"
import {
  useDeviceQuotaCategoryAccess,
  type DeviceQuotaCategoryUser,
} from "../_hooks/useDeviceQuotaCategoryAccess"
import { filterCategoriesWithAncestorsAndDescendants } from "../_utils/filterCategoriesWithAncestorsAndDescendants"
import type {
  CategoryDeleteState,
  CategoryDialogState,
  CategoryListItem,
} from "../_types/categories"
import {
  useCreateMutation,
  useDeleteMutation,
  useUpdateMutation,
} from "./DeviceQuotaCategoryMutations"

interface CategoryContextValue {
  // User/Auth
  user: DeviceQuotaCategoryUser | null
  donViId: number | null
  isFacilitySelected: boolean
  canManageCategories: boolean
  canInspectCategoryDetail: boolean
  canAssignManually: boolean

  // Data — `categories` is search-filtered, `allCategories` is the full set
  categories: CategoryListItem[]
  allCategories: CategoryListItem[]
  isLoading: boolean

  // Search
  searchTerm: string
  setSearchTerm: (term: string) => void

  // Dialog state (discriminated union)
  dialogState: CategoryDialogState
  mutatingCategoryId: number | null

  // Delete state
  categoryToDelete: CategoryDeleteState["categoryToDelete"]

  // Dialog actions
  openCreateDialog: () => void
  openEditDialog: (category: CategoryListItem) => void
  closeDialog: () => void
  openDeleteDialog: (category: CategoryListItem) => void
  closeDeleteDialog: () => void

  // Mutations
  createMutation: ReturnType<typeof useCreateMutation>
  updateMutation: ReturnType<typeof useUpdateMutation>
  deleteMutation: ReturnType<typeof useDeleteMutation>

  // Import dialog (Phase 2)
  isImportDialogOpen: boolean
  openImportDialog: () => void
  closeImportDialog: () => void

  // Helpers
  getDescendantIds: (parentId: number) => Set<number>
}

// ============================================
/** Shares category data, permissions, tenant scope, dialogs, and CRUD mutations. */
const DeviceQuotaCategoryContext = React.createContext<CategoryContextValue | null>(null)

// ============================================
// Provider
// ============================================

interface DeviceQuotaCategoryProviderProps {
  children: React.ReactNode
}

type CategoryUiState = {
  dialogState: CategoryDialogState
  mutatingCategoryId: number | null
  categoryToDelete: CategoryListItem | null
  isImportDialogOpen: boolean
  searchTerm: string
}

type CategoryUiAction =
  | { type: "open-create-dialog" }
  | { type: "open-edit-dialog"; category: CategoryListItem }
  | { type: "close-dialog" }
  | { type: "set-mutating-category"; id: number | null }
  | { type: "open-delete-dialog"; category: CategoryListItem }
  | { type: "close-delete-dialog" }
  | { type: "open-import-dialog" }
  | { type: "close-import-dialog" }
  | { type: "set-search-term"; term: string }

const initialCategoryUiState: CategoryUiState = {
  dialogState: { mode: "closed" },
  mutatingCategoryId: null,
  categoryToDelete: null,
  isImportDialogOpen: false,
  searchTerm: "",
}

function categoryUiStateReducer(state: CategoryUiState, action: CategoryUiAction): CategoryUiState {
  switch (action.type) {
    case "open-create-dialog":
      return { ...state, dialogState: { mode: "create" } }
    case "open-edit-dialog":
      return { ...state, dialogState: { mode: "edit", category: action.category } }
    case "close-dialog":
      return { ...state, dialogState: { mode: "closed" } }
    case "set-mutating-category":
      return { ...state, mutatingCategoryId: action.id }
    case "open-delete-dialog":
      return { ...state, categoryToDelete: action.category }
    case "close-delete-dialog":
      return { ...state, categoryToDelete: null }
    case "open-import-dialog":
      return { ...state, isImportDialogOpen: true }
    case "close-import-dialog":
      return { ...state, isImportDialogOpen: false }
    case "set-search-term":
      return { ...state, searchTerm: action.term }
  }
}

/** Provides category server state and manager-only UI actions to the workspace. */
export function DeviceQuotaCategoryProvider({ children }: DeviceQuotaCategoryProviderProps) {
  const { toast } = useToast()
  const queryClient = useQueryClient()
  const {
    user,
    donViId,
    isFacilitySelected,
    canManageCategories,
    canInspectCategoryDetail,
    canAssignManually,
  } = useDeviceQuotaCategoryAccess()

  const [uiState, dispatchUiState] = React.useReducer(
    categoryUiStateReducer,
    initialCategoryUiState
  )
  const { dialogState, mutatingCategoryId, categoryToDelete, isImportDialogOpen, searchTerm } =
    uiState

  // Single query — fetch ALL categories once (< 500 items, no pagination needed)
  const { data: allCategoriesData, isLoading } = useQuery({
    queryKey: ["dinh_muc_nhom_list", { donViId }],
    queryFn: async () => {
      const result = await callRpc<CategoryListItem[]>({
        fn: "dinh_muc_nhom_list",
        args: { p_don_vi: donViId },
      })
      return result || []
    },
    enabled: isFacilitySelected && donViId !== null,
    staleTime: 60000,
    gcTime: 10 * 60 * 1000,
  })

  const allCategories: CategoryListItem[] = React.useMemo(
    () => allCategoriesData || [],
    [allCategoriesData]
  )

  // Client-side search with ancestor + descendant preservation.
  // Categories page extends matching to include mo_ta.
  const categories: CategoryListItem[] = React.useMemo(
    () =>
      filterCategoriesWithAncestorsAndDescendants(allCategories, searchTerm, {
        matchFn: (cat, needle) =>
          cat.ma_nhom?.toLowerCase().includes(needle) ||
          cat.ten_nhom?.toLowerCase().includes(needle) ||
          (cat.mo_ta ?? "").toLowerCase().includes(needle),
      }),
    [allCategories, searchTerm]
  )

  const invalidateAndRefetch = React.useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ["dinh_muc_nhom_list"] })
    queryClient.invalidateQueries({ queryKey: ["dinh_muc_compliance_summary"] })
  }, [queryClient])

  const openCreateDialog = React.useCallback(() => {
    dispatchUiState({ type: "open-create-dialog" })
  }, [])

  const openEditDialog = React.useCallback((category: CategoryListItem) => {
    dispatchUiState({ type: "open-edit-dialog", category })
  }, [])

  const closeDialog = React.useCallback(() => {
    dispatchUiState({ type: "close-dialog" })
  }, [])

  const openDeleteDialog = React.useCallback((category: CategoryListItem) => {
    dispatchUiState({ type: "open-delete-dialog", category })
  }, [])

  const closeDeleteDialog = React.useCallback(() => {
    dispatchUiState({ type: "close-delete-dialog" })
  }, [])

  const openImportDialog = React.useCallback(() => {
    dispatchUiState({ type: "open-import-dialog" })
  }, [])

  const closeImportDialog = React.useCallback(() => {
    dispatchUiState({ type: "close-import-dialog" })
  }, [])

  const setSearchTerm = React.useCallback((term: string) => {
    dispatchUiState({ type: "set-search-term", term })
  }, [])

  const setMutatingCategoryId = React.useCallback((id: number | null) => {
    dispatchUiState({ type: "set-mutating-category", id })
  }, [])

  const createMutation = useCreateMutation(toast, closeDialog, donViId)

  const updateMutation = useUpdateMutation(toast, closeDialog, setMutatingCategoryId, donViId)

  const deleteMutation = useDeleteMutation(toast, closeDeleteDialog, setMutatingCategoryId, donViId)

  const getDescendantIds = React.useCallback(
    (parentId: number) => {
      const descendants = new Set<number>()
      const stack = [parentId]

      while (stack.length > 0) {
        const current = stack.pop()!
        for (const cat of allCategories) {
          if (cat.parent_id === current && !descendants.has(cat.id)) {
            descendants.add(cat.id)
            stack.push(cat.id)
          }
        }
      }

      return descendants
    },
    [allCategories]
  )

  const value = React.useMemo<CategoryContextValue>(
    () => ({
      user,
      donViId,
      isFacilitySelected,
      canManageCategories,
      canInspectCategoryDetail,
      canAssignManually,
      categories,
      allCategories,
      isLoading,
      searchTerm,
      setSearchTerm,
      dialogState,
      mutatingCategoryId,
      categoryToDelete,
      openCreateDialog,
      openEditDialog,
      closeDialog,
      openDeleteDialog,
      closeDeleteDialog,
      createMutation,
      updateMutation,
      deleteMutation,
      isImportDialogOpen,
      openImportDialog,
      closeImportDialog,
      getDescendantIds,
    }),
    [
      user,
      donViId,
      isFacilitySelected,
      canManageCategories,
      canInspectCategoryDetail,
      canAssignManually,
      categories,
      allCategories,
      isLoading,
      searchTerm,
      setSearchTerm,
      dialogState,
      mutatingCategoryId,
      categoryToDelete,
      openCreateDialog,
      openEditDialog,
      closeDialog,
      openDeleteDialog,
      closeDeleteDialog,
      createMutation,
      updateMutation,
      deleteMutation,
      isImportDialogOpen,
      openImportDialog,
      closeImportDialog,
      getDescendantIds,
    ]
  )

  return (
    <DeviceQuotaCategoryContext.Provider value={value}>
      {children}
    </DeviceQuotaCategoryContext.Provider>
  )
}

export { DeviceQuotaCategoryContext }
export type { CategoryContextValue }
