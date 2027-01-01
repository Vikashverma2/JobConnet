/**
 * Shared constants, palette colors, and formatting helpers for JobConnect.
 * Single source of truth used across Home, FindJobs, JobDetails, PostJob, and Dashboard.
 */

export const CATEGORY_ICONS = {
  Engineering: '⚙️',
  Design: '🎨',
  QA: '🧪',
  Analytics: '📊',
  Cloud: '☁️',
  'AI / ML': '🤖',
  Support: '🎧',
  Marketing: '📣',
  Product: '📦',
  Security: '🔐',
  Content: '✍️',
  Management: '📋',
};

export const JOB_CATEGORIES = Object.keys(CATEGORY_ICONS);

export const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Remote'];

export const DASHBOARD_JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship'];

export const WORK_MODES = ['Remote', 'Hybrid', 'On-site'];

export const EXP_LEVELS = ['Fresher', '1-3 Years', '3-5 Years', '5-8 Years', '8+ Years'];

export const SALARY_RANGES = [
  { label: 'Any Salary', min: 0 },
  { label: 'Up to ₹6L', min: 0, max: 600000 },
  { label: '₹6L – ₹12L', min: 600000, max: 1200000 },
  { label: '₹12L – ₹20L', min: 1200000, max: 2000000 },
  { label: '₹20L+', min: 2000000 },
];

export const JOB_CARD_COLORS = [
  '#2d7ef7',
  '#0ea5e9',
  '#8b5cf6',
  '#f59e0b',
  '#10b981',
  '#ef4444',
  '#f97316',
  '#6366f1',
  '#14b8a6',
  '#ec4899',
];

export const INDUSTRY_OPTIONS = [
  'Technology',
  'Finance & Banking',
  'Healthcare',
  'E-commerce & Retail',
  'Education',
  'Consulting',
  'Manufacturing',
  'Media & Design',
  'Other',
];

export const COMPANY_SIZE_OPTIONS = [
  '1-10 employees',
  '11-50 employees',
  '51-200 employees',
  '201-500 employees',
  '500+ employees',
];

export function pickRandomJobColor() {
  return JOB_CARD_COLORS[Math.floor(Math.random() * JOB_CARD_COLORS.length)];
}

export function getCompanyInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}
