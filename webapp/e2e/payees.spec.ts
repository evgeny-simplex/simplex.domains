import { expect } from "@playwright/test"
import { control, onStep, startOrder, test, uniqueLabel } from "./helpers.ts"

const UNPROVEN = "Sorry, the payment details of this order could not be checked, so they are not shown. Please contact support with the order reference."
const COIN = { btc: "Bitcoin", xmr: "Monero" } as const

for (const method of ["btc", "xmr"] as const) {
  test(`an open ${COIN[method]} invoice whose address the page's keys prove is drawn with its payment details`, async ({ page }) => {
    await startOrder(page, uniqueLabel("payee"), { method })
    await expect(onStep(page).getByText(`${COIN[method]} address`).first()).toBeVisible()
    await expect(onStep(page).locator(".qr")).not.toHaveCount(0)
    await expect(onStep(page).getByText(UNPROVEN)).toHaveCount(0)
  })

  test(`an open ${COIN[method]} invoice paying to another wallet is drawn without its payment details, which could not be checked`, async ({ page, request }) => {
    await control(request, "search", { otherWallet: method })
    await startOrder(page, uniqueLabel("other"), { method })
    await expect(onStep(page).getByText(UNPROVEN)).toBeVisible()
    await expect(onStep(page).getByText(`${COIN[method]} address`)).toHaveCount(0)
    await expect(onStep(page).locator(".qr")).toHaveCount(0)
  })
}
