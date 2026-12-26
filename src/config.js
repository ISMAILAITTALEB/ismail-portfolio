// Central place for outbound links.
//
// The three VITE_* values are optional and can be set in a local `.env`
// file or in the Vercel project settings (see .env.example / README.md).
// Vite inlines them at build time, so changing one requires a rebuild.
//
// If VITE_CRM_URL is not set, it falls back to the deployed CRM demo URL.

const trim = (value) => (typeof value === 'string' ? value.trim() : '')

export const GITHUB_PROFILE_URL = 'https://github.com/ISMAILAITTALEB'

export const LINKEDIN_URL =
  'https://www.linkedin.com/in/ismail-ait-taleb-299803299/'

export const CRM_LIVE_URL =
  trim(import.meta.env.VITE_CRM_URL) || 'https://multi-crm-dashboard.vercel.app'

export const CRM_GITHUB_URL =
  trim(import.meta.env.VITE_CRM_GITHUB_URL) ||
  'https://github.com/ISMAILAITTALEB/multi-crm-dashboard'

export const PORTFOLIO_GITHUB_URL =
  trim(import.meta.env.VITE_PORTFOLIO_GITHUB_URL) ||
  'https://github.com/ISMAILAITTALEB/ismail-portfolio'
