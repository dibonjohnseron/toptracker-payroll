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
  mountOverlay,
  updateUrlDateRange
} from "~utils"

export const config: PlasmoCSConfig = {
  matches: ["https://tracker.toptal.com/*"]
}

const setCalendarToCurrent = () => {
  const { startDate, endDate } = getCurrentPeriod(new Date())
  window.location.href = updateUrlDateRange(startDate, endDate)
}

const PlasmoOverlay: FC<PlasmoCSUIProps> = () => (
  <PeriodButton label="Current Period" onClick={setCalendarToCurrent} />
)

export const render: PlasmoRender<PlasmoCSUIJSXContainer> = async () => {
  mountOverlay("calendar-current-period-container", <PlasmoOverlay />)
}

export default PlasmoOverlay
