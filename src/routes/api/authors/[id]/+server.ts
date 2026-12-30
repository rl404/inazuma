import { HIBIKI_HOST } from '$app/env/private';
import type { RequestHandler } from './$types';

export type AuthorResponse = {
	status: number;
	message: string;
	data: AuthorResponseData;
};

export type AuthorResponseData = {
	id: number;
	first_name: string;
	last_name: string;
};

export const GET: RequestHandler = async ({ params }) => {
	const resp = await fetch(`${HIBIKI_HOST}/authors/${params.id}`);
	return new Response(resp.body, {
		headers: {
			'content-type': 'application/json',
			'cache-control': 'max-age=86400, s-maxage=86400, stale-while-revalidate=86400'
		},
		status: resp.status
	});
};
