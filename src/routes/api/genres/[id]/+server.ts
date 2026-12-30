import { HIBIKI_HOST } from '$app/env/private';
import type { RequestHandler } from './$types';

export type GenreResponse = {
	status: number;
	message: string;
	data: GenreResponseData;
};

export type GenreResponseData = {
	id: number;
	name: string;
};

export const GET: RequestHandler = async ({ params }) => {
	const resp = await fetch(`${HIBIKI_HOST}/genres/${params.id}`);
	return new Response(resp.body, {
		headers: {
			'content-type': 'application/json',
			'cache-control': 'max-age=86400, s-maxage=86400, stale-while-revalidate=86400'
		},
		status: resp.status
	});
};
