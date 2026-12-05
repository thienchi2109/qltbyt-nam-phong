import type { ChartData, ChartTooltipProps, RechartsComponents } from "@/lib/chart-utils"

type AssertFalse<T extends false> = T
type IsAny<T> = 0 extends 1 & T ? true : false

export type ChartUtilsAssertions = {
  chartDataValueNotAny: AssertFalse<IsAny<ChartData[string]>>
  lineChartNotAny: AssertFalse<IsAny<RechartsComponents["LineChart"]>>
  tooltipNotAny: AssertFalse<IsAny<RechartsComponents["Tooltip"]>>
  tooltipPropsNotAny: AssertFalse<IsAny<ChartTooltipProps<number, string>>>
}
