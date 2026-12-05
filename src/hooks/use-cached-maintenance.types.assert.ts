import { maintenanceKeys } from "@/hooks/use-cached-maintenance"
import type { MaintenanceKeyFilters } from "@/hooks/use-cached-maintenance.types"

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type CachedMaintenanceAssertions = {
  listFilters: Assert<Equal<Parameters<typeof maintenanceKeys.list>[0], MaintenanceKeyFilters>>
  scheduleFilters: Assert<
    Equal<Parameters<typeof maintenanceKeys.schedule>[0], MaintenanceKeyFilters>
  >
  planFilters: Assert<Equal<Parameters<typeof maintenanceKeys.plan>[0], MaintenanceKeyFilters>>
}
