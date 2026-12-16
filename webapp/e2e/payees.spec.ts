import { expect } from "@playwright/test"
import { control, NAMES, onCommand, onStep, registrationOf, startOrder, test, uniqueLabel, waitRegistered } from "./helpers.ts"

const UNPROVEN = "Sorry, the payment details of this order could not be checked, so they are not shown. Please contact support with the order reference."
const COIN = { btc: "Bitcoin", xmr: "Monero" } as const

test.use({ serviceWorkers: "block" })

for (const method of ["btc", "xmr"] as const) {
  test(`an open ${COIN[method]} invoice whose address the page's keys prove is drawn, and the order's record keeps the address with its proof`, async ({ page }) => {
    const { invoiceId } = await startOrder(page, uniqueLabel("payee"), { method })
    await expect(onStep(page).getByText(`${COIN[method]} address`).first()).toBeVisible()
    const records = await page.evaluate(() => Object.entries(localStorage).filter(([key]) => key.startsWith("simplex-names:order:")).map(([, value]) => JSON.parse(value)))
    const { payee } = records.find((r) => r.invoiceId === invoiceId)
    expect(payee).toMatchObject({ invoiceId, addressProof: { type: method } })
    await expect(onStep(page).getByText(payee.address).first()).toBeVisible()
  })

  test(`an open ${COIN[method]} invoice paying to another wallet is drawn without its payment details, which could not be checked`, async ({ page, request }) => {
    await control(request, "search", { otherWallet: method })
    await startOrder(page, uniqueLabel("other"), { method })
    await expect(onStep(page).getByText(UNPROVEN)).toBeVisible()
    await expect(onStep(page).getByText(`${COIN[method]} address`)).toHaveCount(0)
    await expect(onStep(page).locator(".qr")).toHaveCount(0)
  })
}

test("a reveal the service refuses loads the page again once, and the page signs it again", async ({ page, request }) => {
  const label = uniqueLabel("reload")
  const { invoiceId } = await startOrder(page, label, { method: "btc" })
  let refused = 0
  await page.route(NAMES, onCommand("reveal", (route) => {
    if (refused > 0) return route.fallback()
    refused += 1
    return route.fulfill({ status: 400, json: { type: "bad_request" } })
  }))
  let loads = 0
  page.on("load", () => { loads += 1 })
  await control(request, `stale/${await registrationOf(request, invoiceId)}`)
  await control(request, `settle/${invoiceId}`)
  await waitRegistered(page, label)
  expect([refused, loads]).toEqual([1, 1])
})
