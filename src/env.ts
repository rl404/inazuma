import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	HIBIKI_HOST: {},
	PUBLIC_GA_ID: { public: true }
});
