type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type InventoryDataFilterContractRemoved = Assert<
  Equal<
    "reportsKeys" extends keyof typeof import("@/app/(app)/reports/hooks/use-inventory-data")
      ? true
      : false,
    false
  >
>
