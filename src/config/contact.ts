/**
 * Central public contact directory for mihora.tech.
 * Add a new published address here once; footer/contact/company/careers
 * surfaces read from this list. Internal-only mailboxes are not listed.
 */
export interface ContactEmail {
  label: string;
  address: string;
  purpose: string;
}

export const CONTACT_EMAILS: ContactEmail[] = [
  { label: 'General', address: 'hello@mihora.tech', purpose: 'General enquiries' },
  { label: 'Information', address: 'info@mihora.tech', purpose: 'Company information' },
  { label: 'Contact', address: 'contact@mihora.tech', purpose: 'Contact the team' },
  { label: 'Support', address: 'support@mihora.tech', purpose: 'Support and help' },
  { label: 'Careers', address: 'careers@mihora.tech', purpose: 'Roles and applications' },
  { label: 'Sales', address: 'sales@mihora.tech', purpose: 'Sales and new engagements' },
  { label: 'Marketing', address: 'marketing@mihora.tech', purpose: 'Marketing and partnerships' },
  { label: 'HR', address: 'hr@mihora.tech', purpose: 'Human resources and legal notices' },
];

export const contactByLabel = (label: string): ContactEmail =>
  CONTACT_EMAILS.find((entry) => entry.label === label) ?? CONTACT_EMAILS[0];

/** Compact set shown in the site footer. */
export const FOOTER_CONTACT_EMAILS: ContactEmail[] = [
  contactByLabel('General'),
  contactByLabel('Contact'),
  contactByLabel('Support'),
  contactByLabel('Sales'),
];

/** Set shown in company/about contexts. */
export const COMPANY_CONTACT_EMAILS: ContactEmail[] = [
  contactByLabel('General'),
  contactByLabel('Information'),
  contactByLabel('Contact'),
  contactByLabel('Careers'),
];
