import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { it, expect, vi } from "vitest"

import { AddTasksDialog } from "@/components/add-tasks-dialog"
import type { MaintenancePlan } from "@/lib/data"
import { callRpc } from "@/lib/rpc-client"
import { createReactQueryWrapper, createTestQueryClient } from "@/test-utils/react-query"

vi.mock("@/lib/rpc-client", () => ({ callRpc: vi.fn() }))

const plan: MaintenancePlan = {
  id: 1,
  created_at: "2026-01-01T00:00:00Z",
  ten_ke_hoach: "Kế hoạch hiệu chuẩn",
  nam: 2026,
  khoa_phong: null,
  trang_thai: "Bản nháp",
  ngay_phe_duyet: null,
  nguoi_duyet: null,
  nguoi_lap_ke_hoach: null,
  loai_cong_viec: "Hiệu chuẩn",
  don_vi: 17,
}

it.each([
  ["Khoa/Phòng", "ICU", "p_khoa_phong_array", "department"],
  ["Người quản lý", "Nguyễn An", "p_nguoi_su_dung_array", "user"],
  ["Vị trí", "Phòng A", "p_vi_tri_lap_dat_array", "location"],
])(
  "opens %s inside the modal and filters from page one",
  async (label, option, rpcParam, bucket) => {
    const rpc = vi.mocked(callRpc)
    rpc.mockReset()
    rpc.mockImplementation(async ({ fn }) =>
      fn === "equipment_filter_buckets"
        ? { [bucket]: [{ name: option, count: 1 }] }
        : { data: [], total: 20 }
    )
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    render(
      <AddTasksDialog
        open
        plan={plan}
        existingEquipmentIds={[]}
        onOpenChange={onOpenChange}
        onSuccess={vi.fn()}
      />,
      {
        wrapper: createReactQueryWrapper(createTestQueryClient()),
      }
    )

    const dialog = within(screen.getByRole("dialog", { name: /Thêm thiết bị vào kế hoạch/ }))
    await waitFor(() => expect(dialog.getByRole("button", { name: "Trang tiếp" })).toBeEnabled())
    await user.click(dialog.getByRole("button", { name: "Trang tiếp" }))
    await waitFor(() => {
      expect(rpc).toHaveBeenCalledWith(
        expect.objectContaining({
          fn: "equipment_list_enhanced",
          args: expect.objectContaining({ p_page: 2 }),
        })
      )
    })
    await user.click(dialog.getByRole("button", { name: label }))
    await user.click(await dialog.findByRole("button", { name: option }))

    await waitFor(() => {
      expect(rpc).toHaveBeenCalledWith(
        expect.objectContaining({
          fn: "equipment_list_enhanced",
          args: expect.objectContaining({ p_don_vi: plan.don_vi, p_page: 1, [rpcParam]: [option] }),
        })
      )
    })
    await user.keyboard("{Escape}")
    expect(dialog.queryByRole("button", { name: option })).not.toBeInTheDocument()
    expect(onOpenChange).not.toHaveBeenCalled()
  }
)
