import { format, formatters, longFormatters } from "date-fns"
import { tz, TZDate } from "@date-fns/tz"
import { type Root, createRoot } from "react-dom/client";
import type { ReactElement } from "react";
const FORCE_BUNDLE = [formatters, longFormatters]

export function updateUrlDateRange(
  startDate: string,
  endDate: string,
  urlString = window.location.href
) {
  const url = new URL(urlString)
  const params = url.searchParams

  if (startDate) {
    params.set("start", startDate)
  }
  if (endDate) {
    params.set("end", endDate)
  }

  url.search = params.toString()
  return url.toString()
}

export const getCurrentPeriod = (currentDate: Date) => {
  // Convert currentDate to Pacific Time
  const pacificTimeZone = "America/Los_Angeles"
  const currentDateInPacific = new TZDate(currentDate, pacificTimeZone)

  // Get the month and year
  const year = currentDateInPacific.getFullYear()
  const month = currentDateInPacific.getMonth() + 1 // getMonth() returns 0-11
  let startDate = ""
  let endDate = ""
  let periodDate = ""

  // Get the current day
  const day = currentDateInPacific.getDate()

  if (day >= 6 && day <= 20) {
    // From 6th to 20th of the month
    startDate = `${year}-${String(month).padStart(2, "0")}-06`
    endDate = format(currentDateInPacific, "yyyy-MM-dd", {
      in: tz(pacificTimeZone)
    })
    periodDate = `${year}-${String(month).padStart(2, "0")}-28`
  } else {
    // From 21st to 5th of the next month
    startDate = `${year}-${String(month).padStart(2, "0")}-21`
    endDate = format(currentDateInPacific, "yyyy-MM-dd", {
      in: tz(pacificTimeZone)
    })
    periodDate =
      month == 12
        ? `${year + 1}-${String(month - 11).padStart(2, "0")}-14`
        : `${year}-${String(month + 1).padStart(2, "0")}-14`
  }

  // Handle the case for the first 5 days of the month
  if (day >= 1 && day <= 5) {
    if (month === 1) {
      // January case
      startDate = `${year - 1}-12-21` // Previous December
    } else {
      startDate = `${year}-${String(month - 1).padStart(2, "0")}-21` // Previous month
    }

    endDate = format(currentDateInPacific, "yyyy-MM-dd", {
      in: tz(pacificTimeZone)
    }) // Current date in specified timezone
    periodDate = `${year}-${String(month).padStart(2, "0")}-14`
  }

  return { startDate, endDate, periodDate }
}

export const getPreviousPeriod = (currentPeriod: {
  startDate: string
  endDate: string
  periodDate: string
}) => {
  const { startDate, endDate } = currentPeriod

  // Parse the start and end dates
  const start = new Date(startDate)
  const end = new Date(endDate)

  // Extract year, month, and day from the start date
  const year = start.getFullYear()
  const month = start.getMonth() // getMonth() returns 0-11
  const day = start.getDate()

  let previousStartDate: Date, previousEndDate: Date

  if (day >= 21 && day <= 31) {
    // Current period is from 21st of previous month to 5th of current month
    previousStartDate = new Date(year, month, 6) // 6th of current month
    previousEndDate = new Date(year, month, 20) // 20th of current month
  } else if (day >= 6 && day <= 20) {
    // Current period is from 6th to 20th of current month
    previousStartDate = new Date(year, month - 1, 21) // 21st of previous month
    previousEndDate = new Date(year, month, 5) // 5th of current month
  }

  // Format dates to 'YYYY-MM-DD'
  const formatDate = (date: Date) => {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
      2,
      "0"
    )}-${String(date.getDate()).padStart(2, "0")}`
  }

  return {
    startDate: formatDate(previousStartDate),
    endDate: formatDate(previousEndDate)
  }
}

export function getOrCreateContainer(containerId: string, parentSelector = "nav"): HTMLElement | null {
  const parent = document.querySelector(parentSelector);
  if (!parent) return null;

  let container = document.getElementById(containerId);
  if (!container) {
    container = document.createElement("div");
    container.id = containerId;
    parent.appendChild(container);
  }
  return container;
}

export function createReactRoot(container: HTMLElement): Root {
  return createRoot(container);
}

export function observeContainerRemoval(
  container: HTMLElement | null,
  onRemoved: () => void
): MutationObserver | null {
  if (!container) return null;

  const observer = new MutationObserver(() => {
    if (container && !document.body.contains(container)) {
      onRemoved();
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  return observer;
}

export const cleanup = (reactRoot: Root | null, rootContainer: HTMLElement | null): void => {
    if (reactRoot) {
        reactRoot.unmount()
        reactRoot = null
    }
    rootContainer = null
}

export function mountOverlay(containerId: string, element: ReactElement): MutationObserver | null {
  let reactRoot: Root | null = null
  let rootContainer: HTMLElement | null = getOrCreateContainer(containerId)

  const renderTo = (container: HTMLElement) => {
    if (!reactRoot) {
      reactRoot = createRoot(container)
    }
    reactRoot.render(element)
  }

  if (rootContainer) {
    renderTo(rootContainer)
  }

  const observer = new MutationObserver(() => {
    // removed from DOM -> unmount
    if (rootContainer && !document.body.contains(rootContainer)) {
      cleanup(reactRoot, rootContainer)
    }

    // ensure container exists and render into it
    const newContainer = getOrCreateContainer(containerId)
    if (newContainer) {
      if (newContainer !== rootContainer) {
        cleanup(reactRoot, rootContainer)
        rootContainer = newContainer
        reactRoot = createRoot(rootContainer)
      }
      if (!reactRoot) {
        reactRoot = createRoot(rootContainer!)
      }
      reactRoot.render(element)
    }
  })

  observer.observe(document.body, {
    childList: true,
    subtree: true
  })

  return observer
}

export function observeAndUpdateLinkPeriod(
  querySelector: string,
  buildHref: (el?: HTMLAnchorElement) => string
): MutationObserver {
  const updateLink = (el: HTMLAnchorElement) => {
    el.onclick = null
    el.addEventListener("click", (e) => {
      e.preventDefault()
      window.location.href = buildHref(el)
    })
  }

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === "childList" && mutation.addedNodes.length > 0) {
        const link = document.querySelector<HTMLAnchorElement>(querySelector)
        if (link) updateLink(link)
      }
    }
  })

  observer.observe(document.body, {
    childList: true,
    subtree: true
  })

  const existing = document.querySelector<HTMLAnchorElement>(querySelector)
  if (existing) updateLink(existing)

  return observer
}