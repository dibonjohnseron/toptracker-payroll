import type {
  PlasmoCSConfig,
  PlasmoCSUIJSXContainer,
  PlasmoCSUIProps,
  PlasmoRender
} from "plasmo"
import type { FC } from "react"

import PeriodButton from "~components/period-button"
import {
  getCurrentPeriod,
  getPreviousPeriod,
  mountOverlay,
  updateUrlDateRange
} from "~utils"

export const config: PlasmoCSConfig = {
  matches: ["https://tracker.toptal.com/*"]
}

const setCalendarToPrevious = () => {
  const currentPeriod = getCurrentPeriod(new Date())
  const { startDate, endDate } = getPreviousPeriod(currentPeriod)
  window.location.href = updateUrlDateRange(startDate, endDate)
}

const PlasmoOverlay: FC<PlasmoCSUIProps> = () => (
  <PeriodButton label="Last Period" onClick={setCalendarToPrevious} />
)

export const render: PlasmoRender<PlasmoCSUIJSXContainer> = async () => {
  mountOverlay("calendar-previous-period-container", <PlasmoOverlay />)
}

export default PlasmoOverlay
