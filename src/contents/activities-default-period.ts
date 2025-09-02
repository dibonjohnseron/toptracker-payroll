import { type PlasmoCSConfig } from "plasmo"
import { getCurrentPeriod, observeAndUpdateLinkPeriod } from "~utils"

export const config: PlasmoCSConfig = {
  matches: ["https://tracker.toptal.com/*"]
}

const querySelector =
  'div.scrollable-content ul[role="menu"] a[href="/app/my-activities"]'

const startObserving = () => {
  observeAndUpdateLinkPeriod(querySelector, () => {
    const { startDate, endDate } = getCurrentPeriod(new Date())
    return `https://tracker.toptal.com/app/my-activities?start=${startDate}&end=${endDate}&projects=all`
  })
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startObserving)
} else {
  startObserving()
}
