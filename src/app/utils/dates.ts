const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** A month, as 'YYYY-MM' */
export type YearMonth = `${number}-${number}`;

export interface DateRange {
	start: YearMonth;
	/** Null while it's ongoing */
	end: YearMonth | null;
}

function parse(month: YearMonth): { year: number; month: number } {
	const [year, m] = month.split('-').map(Number);
	return { year, month: m };
}

function currentMonth(): YearMonth {
	const now = new Date();
	return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}` as YearMonth;
}

/** '2025-09' -> 'Sep 2025' */
export function formatMonth(month: YearMonth): string {
	const { year, month: m } = parse(month);
	return `${MONTHS[m - 1]} ${year}`;
}

/** 'Sep 2025 – Present' */
export function formatRange({ start, end }: DateRange): string {
	return `${formatMonth(start)} – ${end ? formatMonth(end) : 'Present'}`;
}

/** Whole months from start to end (or now), counting both ends */
export function monthsBetween({ start, end }: DateRange): number {
	const a = parse(start);
	const b = parse(end ?? currentMonth());
	return (b.year - a.year) * 12 + (b.month - a.month) + 1;
}

/** '3 yrs 7 mos' */
export function formatDuration(range: DateRange): string {
	const total = monthsBetween(range);
	const years = Math.floor(total / 12);
	const months = total % 12;
	const parts: string[] = [];
	if (years > 0) parts.push(`${years} ${years === 1 ? 'yr' : 'yrs'}`);
	if (months > 0) parts.push(`${months} ${months === 1 ? 'mo' : 'mos'}`);
	return parts.join(' ');
}
