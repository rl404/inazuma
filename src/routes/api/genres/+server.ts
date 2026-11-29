import type { RequestHandler } from './$types';
import { env } from '$env/dynamic/private';
import type { GenreResponseData } from './[id]/+server';

export type GenresResponse = {
	status: number;
	message: string;
	data: GenreResponseData[];
};

export const GET = (async ({ url }) => {
	const queries = new URLSearchParams(
		['name', 'page', 'limit'].reduce(
			(acc, curr) => ({ ...acc, [curr]: url.searchParams.get(curr) ?? '' }),
			{}
		)
	);

	const resp = await fetch(`${env.HIBIKI_HOST}/genres?${queries.toString()}`);
	const data = await resp.json();
	return new Response(JSON.stringify(data), {
		headers: {
			'content-type': 'application/json',
			'cache-control': 'max-age=86400, s-maxage=86400, stale-while-revalidate=86400'
		},
		status: resp.status
	});
}) satisfies RequestHandler;
