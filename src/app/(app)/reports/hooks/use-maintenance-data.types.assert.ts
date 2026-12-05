import {
  defaultMaintenanceReportData,
  type MaintenanceReportData,
  type RepairUsageCostCorrelation,
  type RepairUsageCostCorrelationScope,
  type TopEquipmentRepairCostEntry,
} from "@/app/(app)/reports/hooks/use-maintenance-data.types"

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type MaintenanceReportDataAssertions = {
  defaultPayload: Assert<Equal<typeof defaultMaintenanceReportData, MaintenanceReportData>>
  topEquipmentRepairCostsEntry: Assert<
    Equal<MaintenanceReportData["topEquipmentRepairCosts"][number], TopEquipmentRepairCostEntry>
  >
  repairUsageCostCorrelation: Assert<
    Equal<MaintenanceReportData["charts"]["repairUsageCostCorrelation"], RepairUsageCostCorrelation>
  >
  periodCorrelationScope: Assert<
    Equal<
      MaintenanceReportData["charts"]["repairUsageCostCorrelation"]["period"],
      RepairUsageCostCorrelationScope
    >
  >
}
