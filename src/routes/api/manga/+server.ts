import { HIBIKI_HOST } from '$app/env/private';
import type { MangaResponseData } from './[id]/+server';
import type { RequestHandler } from './$types';

export type MangasResponse = {
	status: number;
	message: string;
	data: MangaResponseData[];
	meta: MangasResponseMeta;
};

type MangasResponseMeta = {
	page: number;
	limit: number;
	total: number;
};

export const GET: RequestHandler = async ({ url }) => {
	const queries = new URLSearchParams(
		[
			'mode',
			'title',
			'type',
			'status',
			'start_date',
			'end_date',
			'author_id',
			'magazine_id',
			'genre_id',
			'nsfw',
			'sort',
			'page',
			'limit'
		].reduce((acc, curr) => ({ ...acc, [curr]: url.searchParams.get(curr) ?? '' }), {})
	);

	const resp = await fetch(`${HIBIKI_HOST}/manga?${queries.toString()}`);

	return new Response(resp.body, {
		headers: {
			'content-type': 'application/json',
			'cache-control': 'max-age=86400, s-maxage=86400, stale-while-revalidate=86400'
		},
		status: resp.status
	});
};
