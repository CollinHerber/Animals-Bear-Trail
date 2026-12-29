<script lang="ts">
	import { page } from '$app/state';
	import { onMount, setContext } from 'svelte';
	import { schedule } from '#lib/site.ts';
	import '../app.css';
	import Footer from '#lib/components/Footer.svelte';
	import Header from '#lib/components/Header.svelte';

	let { children, data } = $props();
	let canonicalUrl = $derived(page.url.origin + page.url.pathname);
	let socialImage = $derived(new URL('/og.png', page.url.origin).toString());
	let instant = $state<number>();
	let current = $derived(schedule(new Date(instant ?? data.now)));
	setContext('hours', () => current);
	onMount(() => {
		function refresh() {
			instant = Date.now();
		}
		refresh();
		const interval = setInterval(refresh, 15000);
		document.addEventListener('visibilitychange', refresh);
		window.addEventListener('pageshow', refresh);
		return () => {
			clearInterval(interval);
			document.removeEventListener('visibilitychange', refresh);
			window.removeEventListener('pageshow', refresh);
		};
	});
</script>

<svelte:head>
	<link rel="preload" href="/fonts/oswald-700.woff2" as="font" type="font/woff2" crossorigin="anonymous" />
	<link rel="icon" type="image/png" href="/favicon.png" />
	<link rel="canonical" href={canonicalUrl} />
	<meta name="theme-color" content="#18130f" />
	<meta property="og:site_name" content="Animal's Bear Trail Bar" />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:image" content={socialImage} />
	<meta property="og:image:width" content="1733" />
	<meta property="og:image:height" content="909" />
	<meta
		property="og:image:alt"
		content="Animal's Bear Trail — Mountain, Wisconsin, with a bear claw tearing through a rustic Northwoods poster"
	/>
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:image" content={socialImage} />
</svelte:head>

<Header />
<main id="main-content">{@render children()}</main>
<Footer />
