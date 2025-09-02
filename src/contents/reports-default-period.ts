import { type PlasmoCSConfig } from "plasmo"
import { getCurrentPeriod, observeAndUpdateLinkPeriod } from "~utils"

export const config: PlasmoCSConfig = {
  matches: ["https://tracker.toptal.com/*"]
}

const querySelector =
  'div.scrollable-content ul[role="menu"] a[href="/app/reports"]'

const startObserving = () => {
  observeAndUpdateLinkPeriod(querySelector, () => {
    const { startDate, endDate } = getCurrentPeriod(new Date())
    return `https://tracker.toptal.com/app/reports?start=${startDate}&end=${endDate}&workers=all&projects=latest&chart=projects&table=timesheet&grouping=projects`
  })
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startObserving)
} else {
  startObserving()
}
