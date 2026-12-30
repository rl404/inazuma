import { error } from '@sveltejs/kit';
import { HIBIKI_HOST } from '$app/env/private';
import type { GenresResponse } from '../api/genres/+server';
import type { MagazinesResponse } from '../api/magazines/+server';
import type { PageServerLoad } from './$types';

export type MangaSearchResponse = {
	magazines: MagazinesResponse;
	genres: GenresResponse;
};

export const config = {
	isr: {
		expiration: 60 * 60 * 24 * 7
	}
};

export const load: PageServerLoad = async () => {
	const [magazineResp, genreResp] = await Promise.all([
		fetch(`${HIBIKI_HOST}/magazines?limit=-1`),
		fetch(`${HIBIKI_HOST}/genres?limit=-1`)
	]);

	if (!magazineResp || !genreResp) {
		error(500, 'internal server error');
	}

	const [magazineBody, genreBody] = (await Promise.all([
		magazineResp.json(),
		genreResp.json()
	])) as [MagazinesResponse, GenresResponse];

	if (!magazineResp.ok) {
		error(magazineResp.status, magazineBody.message || magazineResp.statusText);
	}

	if (!genreResp.ok) {
		error(genreResp.status, genreBody.message || genreResp.statusText);
	}

	return {
		magazines: magazineBody,
		genres: genreBody
	};
};
