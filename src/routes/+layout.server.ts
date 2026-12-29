import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = () => ({ now: Date.now() });
