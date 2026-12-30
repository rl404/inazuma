import { HIBIKI_HOST } from '$app/env/private';
import type { MagazineResponseData } from './[id]/+server';
import type { RequestHandler } from './$types';

export type MagazinesResponse = {
	status: number;
	message: string;
	data: MagazineResponseData[];
	meta: MagazinesResponseMeta;
};

type MagazinesResponseMeta = {
	page: number;
	limit: number;
	total: number;
};

export const GET: RequestHandler = async ({ url }) => {
	const queries = new URLSearchParams(
		['name', 'page', 'limit'].reduce(
			(acc, curr) => ({ ...acc, [curr]: url.searchParams.get(curr) ?? '' }),
			{}
		)
	);

	const resp = await fetch(`${HIBIKI_HOST}/magazines?${queries.toString()}`);

	return new Response(resp.body, {
		headers: {
			'content-type': 'application/json',
			'cache-control': 'max-age=86400, s-maxage=86400, stale-while-revalidate=86400'
		},
		status: resp.status
	});
};
