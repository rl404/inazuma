import axios from 'axios';
import { MonthNames } from './const';

type BaseResponse = {
	status: number;
	message: string;
};

export const handleAxiosError = (error: unknown): string => {
	if (axios.isAxiosError<BaseResponse>(error)) {
		return error.response?.data?.message || error.message;
	}
	if (error instanceof Error) {
		return error.message;
	}
	return 'internal server error';
};

export const groupArr = <T>(data: T[], n: number): T[][] => {
	const group: T[][] = [];
	for (let i = 0, j = 0; i < data.length; i++) {
		if (i >= n && i % n === 0) j++;
		group[j] = group[j] || [];
		group[j].push(data[i]);
	}
	return group;
};

export const toDate = (str: string | null): Date | null => {
	if (str === null) return null;
	if (isNaN(new Date(str).getTime())) return null;
	return new Date(str);
};

export const clickAway =
	(fn: () => void) =>
	(el: Node): { destroy(): void } => {
		const handleClick = (e: MouseEvent) => {
			if (el && e.target instanceof Node && !el.contains(e.target) && !e.defaultPrevented) {
				fn();
			}
		};

		document.addEventListener('click', handleClick, true);

		return {
			destroy() {
				document.removeEventListener('click', handleClick, true);
			}
		};
	};

export const formatAuthor = (first: string, last: string): string => {
	return first === '' ? last : last === '' ? first : first + ' ' + last;
};

export const formatMALDate = (year: number, month: number, day: number): string => {
	const d: string[] = [];
	if (year > 0) d.push(year.toString());
	if (month > 0) d.push(MonthNames[month - 1].slice(0, 3));
	if (day > 0) d.push(day.toString());
	return d.length > 0 ? d.join(' ') : '-';
};

export const toURL = (str: string): string => {
	return str.replace(/[^a-zA-Z0-9-]+/g, '_').replace(/^_+|_+$/g, '');
};
