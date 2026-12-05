import type { ReactElement } from "react"
import { render } from "@testing-library/react"
import { equipmentStatusCatalogKey } from "@/hooks/use-equipment-status-catalog"
import type { EquipmentStatusRow } from "@/lib/equipment-status"
import { createReactQueryWrapper, createTestQueryClient } from "@/test-utils/react-query"

/** Renders a toolbar with a fresh query cache and a ready status catalog. */
export function renderEquipmentToolbar(ui: ReactElement) {
  const queryClient = createTestQueryClient()
  queryClient.setQueryData<EquipmentStatusRow[]>(equipmentStatusCatalogKey, [
    {
      status_value: "Hoạt động",
      display_order: 1,
      is_active: true,
      is_terminal: false,
      requires_end_date: false,
      blocks_operational_actions: false,
      is_liquidation: false,
    },
  ])
  return render(ui, { wrapper: createReactQueryWrapper(queryClient) })
}
