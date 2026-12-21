// "Sep 2025 - Nov 2026" -> "2025 – 2026", "Jan 2025 - Jun 2025" -> "2025", "Nov 2026 - Present" -> "2026 – Now"
export const formatYearSpan = (duration: string): string => {
  const [start, end = ""] = duration.split(/\s+-\s+/)
  const startYear = start.match(/\d{4}/)?.[0] ?? start
  if (/present/i.test(end)) return `${startYear} – Now`

  const endYear = end.match(/\d{4}/)?.[0]
  if (!endYear || endYear === startYear) return startYear
  return `${startYear} – ${endYear}`
}
