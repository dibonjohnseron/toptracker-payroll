import { type PlasmoCSConfig } from "plasmo"
import { getCurrentPeriod, observeAndUpdateLinkPeriod } from "~utils"

export const config: PlasmoCSConfig = {
  matches: ["https://tracker.toptal.com/*"]
}

const querySelector =
  'div.scrollable-content ul[role="menu"] a[href="/app/payments/invoices"]'

const startObserving = () => {
  observeAndUpdateLinkPeriod(querySelector, () => {
    const { startDate, endDate } = getCurrentPeriod(new Date())
    return `https://tracker.toptal.com/app/payments/invoices?start=${startDate}&end=${endDate}&limit=50&page=1&statuses=all&projects=all&sort-by=client_names&sort-order=asc&clients=all`
  })
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startObserving)
} else {
  startObserving()
}