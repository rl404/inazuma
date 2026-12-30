import { HIBIKI_HOST } from '$app/env/private';
import type { GenreResponseData } from './[id]/+server';
import type { RequestHandler } from './$types';

export type GenresResponse = {
	status: number;
	message: string;
	data: GenreResponseData[];
	meta: GenresResponseMeta;
};

type GenresResponseMeta = {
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

	const resp = await fetch(`${HIBIKI_HOST}/genres?${queries.toString()}`);

	return new Response(resp.body, {
		headers: {
			'content-type': 'application/json',
			'cache-control': 'max-age=86400, s-maxage=86400, stale-while-revalidate=86400'
		},
		status: resp.status
	});
};
