import { error } from '@sveltejs/kit';
import { HIBIKI_HOST } from '$app/env/private';
import type { MangaResponse } from '../../../api/manga/[id]/+server';
import type { PageServerLoad } from './$types';

export const config = {
	isr: {
		expiration: 60 * 60 * 24 * 7
	}
};

export const load: PageServerLoad = async ({ params }) => {
	const resp = await fetch(`${HIBIKI_HOST}/manga/${params.id}`);
	if (!resp) {
		error(500, 'internal server error');
	}

	const body = (await resp.json()) as MangaResponse;
	if (!resp.ok) {
		error(resp.status, body.message || resp.statusText);
	}

	return body;
};
