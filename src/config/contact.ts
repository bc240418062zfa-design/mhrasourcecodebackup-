/**
 * Central public contact directory for mihora.tech.
 * Only these three addresses are published: dispatch, support, and HR.
 * Internal-only mailboxes are not listed.
 */
export interface ContactEmail {
  label: string;
  address: string;
  purpose: string;
}

export const CONTACT_EMAILS: ContactEmail[] = [
  { label: 'Dispatch', address: 'dispatch@mihora.tech', purpose: 'Field engineer dispatch and staffing requirements' },
  { label: 'Support', address: 'support@mihora.tech', purpose: 'IT support enquiries' },
  { label: 'HR', address: 'hr@mihora.tech', purpose: 'Permanent roles, applications, and human resources' },
];

/**
 * Older pages may still ask for legacy labels (General, Careers, Sales, …).
 * Map them onto the three published addresses so no page breaks or shows a
 * retired mailbox.
 */
const LEGACY_LABEL_MAP: Record<string, string> = {
  General: 'Dispatch',
  Information: 'Dispatch',
  Contact: 'Dispatch',
  Sales: 'Dispatch',
  Marketing: 'Dispatch',
  Careers: 'HR',
};

export const contactByLabel = (label: string): ContactEmail => {
  const resolved = LEGACY_LABEL_MAP[label] ?? label;
  return CONTACT_EMAILS.find((entry) => entry.label === resolved) ?? CONTACT_EMAILS[0];
};

/** Compact set shown in the site footer. */
export const FOOTER_CONTACT_EMAILS: ContactEmail[] = [
  contactByLabel('Dispatch'),
  contactByLabel('Support'),
  contactByLabel('HR'),
];

/** Set shown in company/about contexts. */
export const COMPANY_CONTACT_EMAILS: ContactEmail[] = [
  contactByLabel('Dispatch'),
  contactByLabel('Support'),
  contactByLabel('HR'),
];
