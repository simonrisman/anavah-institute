import { base } from '$app/paths';

/**
 * Phillip's free Calendly plan allows one active event. The public name is
 * "Initial Inquiry"; the permanent slug is still /30min (not a /d/ link).
 * Patients and providers share it.
 */
export const patientBookingUrl = 'https://calendly.com/scherb-anavah-institute/30min';
export const providerBookingUrl = patientBookingUrl;

/** True only for a real https://calendly.com/... event link. */
export function isCalendlyEventUrl(value: string): boolean {
  const candidate = value.trim();
  if (!candidate) return false;

  try {
    const url = new URL(candidate);
    const path = url.pathname.replace(/\/+$/, '');
    return url.protocol === 'https:' && url.hostname === 'calendly.com' && path.length > 1;
  } catch {
    return false;
  }
}

export const patientBookingHref = isCalendlyEventUrl(patientBookingUrl)
  ? patientBookingUrl.trim()
  : `${base}/contact`;

export const providerBookingHref = isCalendlyEventUrl(providerBookingUrl)
  ? providerBookingUrl.trim()
  : `${base}/providers#book`;
