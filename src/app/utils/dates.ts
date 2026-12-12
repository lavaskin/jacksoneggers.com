const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function parse(month: string): { year: number; month: number } {
	const [year, m] = month.split('-').map(Number);
	return { year, month: m };
}

function currentMonth(): string {
	const now = new Date();
	return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

/** '2025-09' -> 'Sep 2025' */
export function formatMonth(month: string): string {
	const { year, month: m } = parse(month);
	return `${MONTHS[m - 1]} ${year}`;
}

/** 'Sep 2025 – Present' */
export function formatRange(start: string, end: string | null): string {
	return `${formatMonth(start)} – ${end ? formatMonth(end) : 'Present'}`;
}

/** Whole months from start to end (or now), counting both ends */
export function monthsBetween(start: string, end: string | null): number {
	const a = parse(start);
	const b = parse(end ?? currentMonth());
	return (b.year - a.year) * 12 + (b.month - a.month) + 1;
}

/** '3 yrs 7 mos' */
export function formatDuration(start: string, end: string | null): string {
	const total = monthsBetween(start, end);
	const years = Math.floor(total / 12);
	const months = total % 12;
	const parts: string[] = [];
	if (years > 0) parts.push(`${years} ${years === 1 ? 'yr' : 'yrs'}`);
	if (months > 0) parts.push(`${months} ${months === 1 ? 'mo' : 'mos'}`);
	return parts.join(' ');
}
