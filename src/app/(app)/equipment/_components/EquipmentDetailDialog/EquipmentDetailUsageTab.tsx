import { Equipment } from "@/types/database"
import { UsageHistoryTab } from "@/components/usage-history-tab"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { EquipmentDataset } from "../../_hooks/equipmentDataset"

interface EquipmentDetailUsageTabProps {
  equipment: Equipment
  equipmentDataset: EquipmentDataset
}

/** Renders usage history for the active equipment dataset. */
export function EquipmentDetailUsageTab({
  equipment,
  equipmentDataset,
}: EquipmentDetailUsageTabProps) {
  return (
    <ScrollArea className="h-full pr-4">
      <div className="py-4">
        <UsageHistoryTab equipment={equipment} equipmentDataset={equipmentDataset} />
      </div>
    </ScrollArea>
  )
}
