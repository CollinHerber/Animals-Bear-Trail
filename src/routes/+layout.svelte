<script lang="ts">
	import { page } from '$app/state';
	import '../app.css';
	import Footer from '$lib/components/Footer.svelte';
	import Header from '$lib/components/Header.svelte';

	let { children } = $props();
	let canonicalUrl = $derived(page.url.origin + page.url.pathname);
	let socialImage = $derived(new URL('/og.png', page.url.origin).toString());
</script>

<svelte:head>
	<link rel="icon" type="image/png" href="/favicon.png" />
	<link rel="canonical" href={canonicalUrl} />
	<meta name="theme-color" content="#130f0d" />
	<meta property="og:site_name" content="Animal's Bear Trail Bar" />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:image" content={socialImage} />
	<meta property="og:image:width" content="1733" />
	<meta property="og:image:height" content="909" />
	<meta property="og:image:alt" content="Animal's Bear Trail — Mountain, Wisconsin, with a bear claw tearing through a rustic Northwoods poster" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:image" content={socialImage} />
</svelte:head>

<Header />
<main id="main-content">{@render children()}</main>
<Footer />
