<script lang="ts">
	import Hero from '#lib/components/Hero.svelte';
	import Hours from '#lib/components/Hours.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Photo from '#lib/components/Photo.svelte';
	import { business, menu } from '#lib/site.ts';

	const localBusiness = {
		'@context': 'https://schema.org',
		'@type': 'BarOrPub',
		name: business.name,
		image: ['/images/bar-interior.jpg', '/images/bear-trail-exterior.jpg'],
		telephone: business.phoneHref.slice(4),
		priceRange: '$',
		servesCuisine: 'American bar and grill',
		address: {
			'@type': 'PostalAddress',
			streetAddress: business.address,
			addressLocality: 'Mountain',
			addressRegion: 'WI',
			postalCode: '54149',
			addressCountry: 'US'
		},
		sameAs: [business.facebook]
	};
</script>

<svelte:head>
	<title>Animal's Bear Trail Bar | Backwoods Bar &amp; Grill in Mountain, WI</title>
	<meta
		name="description"
		content="Stop at Animal’s Bear Trail on Highway 64 in Mountain, Wisconsin. Find regular bar and kitchen hours, menu favorites and directions."
	/>
	<meta property="og:title" content="Animal’s Bear Trail Bar | Mountain, Wisconsin" />
	<meta property="og:description" content="Good trails. Cold drinks. No pretense. Find us on Highway 64." />
	<meta property="og:type" content="website" />
	{@html '<script type="application/ld+json">' + JSON.stringify(localBusiness) + '</scr' + 'ipt>'}
</svelte:head>

<Hero />
<Hours />
<section class="timber">
	<div class="wrap split">
		<div>
			<p class="eyebrow">From the kitchen</p>
			<h2 class="title">Save room for <span>the curds.</span></h2>
			<p class="copy">
				A French dip for you. {menu[0].items[0]} for the table. How many you actually share is between you and the
				table.
			</p>
			<a class="btn gold" href="/menu">See the menu <Icon name="arrow" /></a>
		</div>
		<div class="food"><Photo name="french-dip" /></div>
	</div>
</section>
<section class="wrap split">
	<div class="print"><Photo name="facebook-cover" /></div>
	<div>
		<p class="eyebrow">Around the bar</p>
		<h2 class="title">Come as <em>you are.</em></h2>
		<p class="copy">
			Mud on your boots? Snow on your jacket? You’re in good company. Pull up a stool and tell us how the
			trails were.
		</p>
		<a class="link" href="/about">Meet the Bear Trail <Icon name="arrow" /></a>
	</div>
</section>

<style>
	.food {
		aspect-ratio: 1.35;
		clip-path: polygon(0 6%, 30% 3%, 28% 4%, 100% 0, 98% 93%, 70% 96%, 74% 95%, 2% 100%);
		transform: rotate(3deg);
	}
	span {
		color: var(--gold);
	}
	.print {
		aspect-ratio: 1.08;
	}
	a {
		margin-top: 22px;
	}
</style>
