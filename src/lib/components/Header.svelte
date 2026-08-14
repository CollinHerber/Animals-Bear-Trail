<script lang="ts">
	import { page } from '$app/state';
	import { Button } from 'flowbite-svelte';
	import { BarsOutline, CloseOutline, PhoneOutline } from 'flowbite-svelte-icons';
	import { business } from '$lib/site';

	let menuOpen = $state(false);
	let pathname = $derived(page.url.pathname);
	const links = [
		{ href: '/', label: 'Home' },
		{ href: '/about', label: 'About' },
		{ href: '/menu', label: 'Menu' }
	];
</script>

<header class="sticky top-0 z-50 border-b border-tan-300/25 bg-bark-950/95 text-tan-50 shadow-2xl backdrop-blur">
	<a href="#main-content" class="sr-only z-[60] rounded bg-tan-50 px-4 py-3 text-bark-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
	<div class="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-5 px-4 sm:px-6 lg:px-8">
		<a href="/" class="group flex min-w-0 items-center gap-3" aria-label="Animal's Bear Trail home">
			<img src="/brand-mark.png" alt="" class="h-14 w-14 rounded-sm object-cover shadow-lg ring-1 ring-tan-300/40" />
			<span class="min-w-0">
				<span class="block font-display text-xl font-bold leading-none tracking-tight text-tan-50 sm:text-2xl">Animal's</span>
				<span class="mt-1 block text-[0.66rem] font-extrabold uppercase tracking-[0.24em] text-tan-300 sm:text-xs">Bear Trail Bar</span>
			</span>
		</a>

		<nav class="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
			{#each links as link}
				<a
					href={link.href}
					aria-current={pathname === link.href ? 'page' : undefined}
					class="rounded-sm px-4 py-3 text-sm font-extrabold uppercase tracking-[0.16em] transition-colors {pathname === link.href ? 'bg-ember-800 text-white' : 'text-tan-100 hover:bg-bark-800 hover:text-white'}"
				>{link.label}</a>
			{/each}
		</nav>

		<div class="hidden md:block">
			<Button href={business.phoneHref} class="rounded-sm border-0 bg-tan-200 px-5 py-3 font-extrabold text-bark-950 hover:bg-tan-100 focus:ring-tan-300">
				<PhoneOutline class="me-2 h-4 w-4" /> Call us
			</Button>
		</div>

		<button
			type="button"
			class="inline-flex h-12 w-12 items-center justify-center rounded-sm border border-tan-300/40 text-tan-100 hover:bg-bark-800 md:hidden"
			aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
			aria-expanded={menuOpen}
			onclick={() => (menuOpen = !menuOpen)}
		>
			{#if menuOpen}<CloseOutline class="h-6 w-6" />{:else}<BarsOutline class="h-6 w-6" />{/if}
		</button>
	</div>

	{#if menuOpen}
		<nav class="border-t border-tan-300/20 bg-bark-900 px-4 py-4 md:hidden" aria-label="Mobile navigation">
			<div class="mx-auto grid max-w-7xl gap-2">
				{#each links as link}
					<a href={link.href} onclick={() => (menuOpen = false)} class="rounded-sm px-4 py-3 text-base font-extrabold uppercase tracking-[0.14em] {pathname === link.href ? 'bg-ember-800 text-white' : 'text-tan-100 hover:bg-bark-800'}">{link.label}</a>
				{/each}
				<a href={business.phoneHref} class="mt-2 flex items-center justify-center rounded-sm bg-tan-200 px-4 py-3 font-extrabold text-bark-950">
					<PhoneOutline class="me-2 h-5 w-5" /> {business.phone}
				</a>
			</div>
		</nav>
	{/if}
</header>
