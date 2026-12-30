import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	HIBIKI_HOST: { schema: (value) => value },
	PUBLIC_GA_ID: { public: true, schema: (value) => value }
});
