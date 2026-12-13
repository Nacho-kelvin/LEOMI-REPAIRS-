import { SERVICES } from './services'
import { SERVICE_AREA_COVERAGE, SITE } from '../config/site'

const areaCount = SERVICE_AREA_COVERAGE.reduce(
  (n, county) => n + county.regions.reduce((m, region) => m + region.areas.length, 0),
  0,
)

/**
 * Counter figures shown on the home page.
 * Every item with a numeric `value` is derived from data already on this site (services, coverage list,
 * opening hours), so nothing here is invented.
 *
 * OWNER TO COMPLETE: the items below have `value: null`, so they are NOT shown. Replace `null` with
 * your real, verifiable number (and optionally a suffix such as '+' or '%') and the counter appears.
 */
export const STATS = [
  { id: 'years', icon: 'Award', value: 7, label: 'Years in the appliance repair business' },
  { id: 'appliances', icon: 'Wrench', value: SERVICES.length, label: 'Appliance categories repaired' },
  { id: 'areas', icon: 'MapPin', value: areaCount, label: 'Towns, estates and areas across Nairobi and Kiambu' },
  { id: 'days', icon: 'CalendarDays', value: 6, label: 'Days a week open, Sunday emergencies too' },
  // ---- placeholders: fill in with real figures to show them ----
  { id: 'customers', icon: 'Users', value: null, suffix: '+', label: 'Customers served' },
  { id: 'satisfaction', icon: 'ThumbsUp', value: null, suffix: '%', label: 'Customer satisfaction' },
]

export { SITE }
