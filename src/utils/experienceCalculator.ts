export interface ExperienceDuration {
  totalMonths: number;
  years: number;
  remainingMonths: number;
  displayShort: string;
  displayDetailed: string;
}

const INTERNSHIP_START = new Date(2025, 4, 1); // May 2025
const FULLTIME_END_FALLBACK = new Date(); // Present

/**
 * Calculates combined internship (May 2025 - Nov 2025) and full-time
 * (Nov 2025 - Present) experience dynamically from verified dates.
 */
export function calculateExperienceDuration(referenceDate: Date = FULLTIME_END_FALLBACK): ExperienceDuration {
  const startYear = INTERNSHIP_START.getFullYear();
  const startMonth = INTERNSHIP_START.getMonth();

  const endYear = referenceDate.getFullYear();
  const endMonth = referenceDate.getMonth();

  const rawMonths = (endYear - startYear) * 12 + (endMonth - startMonth) + 1;
  const totalMonths = Math.max(1, rawMonths);

  const years = Math.floor(totalMonths / 12);
  const remainingMonths = totalMonths % 12;

  const decimalYears = (totalMonths / 12).toFixed(1);
  const displayShort =
    totalMonths >= 18 ? '1.5+ years' : totalMonths >= 12 ? `${decimalYears} years` : `${totalMonths} months`;

  const yearPart = years > 0 ? `${years} yr${years > 1 ? 's' : ''}` : '';
  const monthPart = remainingMonths > 0 ? `${remainingMonths} mo${remainingMonths > 1 ? 's' : ''}` : '';
  const displayDetailed = [yearPart, monthPart].filter(Boolean).join(' ');

  return {
    totalMonths,
    years,
    remainingMonths,
    displayShort,
    displayDetailed,
  };
}
