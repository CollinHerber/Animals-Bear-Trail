<script lang="ts">
	import { Button } from 'flowbite-svelte';
	import {
		ArrowRightOutline,
		BeerMugEmptyOutline,
		ClockOutline,
		FireOutline,
		MapPinOutline
	} from 'flowbite-svelte-icons';
	import { business, highlights, hours } from '$lib/site';

	const localBusiness = {
		'@context': 'https://schema.org',
		'@type': 'BarOrPub',
		name: business.name,
		image: ['/images/bar-interior.jpg', '/images/bear-trail-exterior.jpg'],
		telephone: '+1-715-276-6698',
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
	<title>Animal's Bear Trail Bar | Backwoods Bar & Grill in Mountain, WI</title>
	<meta name="description" content="Animal's Bear Trail is a friendly Northwoods bar and grill in Mountain, Wisconsin. Trail-side drinks, hearty food, and a kitchen open until 8 PM." />
	<meta property="og:title" content="Animal's Bear Trail Bar | Mountain, Wisconsin" />
	<meta property="og:description" content="Good food, cold drinks and a warm Northwoods welcome—right off Highway 64." />
	<meta property="og:type" content="website" />
	{@html `<script type="application/ld+json">${JSON.stringify(localBusiness)}<\/script>`}
</svelte:head>

<section class="grain relative isolate min-h-[78vh] overflow-hidden bg-bark-950 text-white">
	<img src="/images/bar-interior.jpg" alt="The warm, wood-paneled bar at Animal's Bear Trail with guests gathered inside" class="absolute inset-0 -z-20 h-full w-full object-cover object-center" fetchpriority="high" />
	<div class="absolute inset-0 -z-10 bg-gradient-to-r from-bark-950 via-bark-950/85 to-bark-950/25"></div>
	<div class="absolute inset-x-0 bottom-0 -z-10 h-44 bg-gradient-to-t from-bark-950 to-transparent"></div>

	<div class="mx-auto flex min-h-[78vh] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
		<div class="max-w-3xl">
			<div class="mb-6 inline-flex items-center gap-2 rounded-sm border border-tan-200/35 bg-bark-950/60 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.22em] text-tan-200 backdrop-blur">
				<MapPinOutline class="h-4 w-4" /> Mountain, Wisconsin
			</div>
			<h1 class="display-heading text-5xl leading-[0.94] text-white sm:text-7xl lg:text-[5.6rem]">
				Good trails.<br /><span class="text-tan-200">Cold drinks.</span><br />No pretense.
			</h1>
			<p class="mt-7 max-w-2xl text-lg leading-8 text-tan-100 sm:text-xl">Your backwoods bar and grill on Highway 64—built for riders, locals, hunters, families and anybody looking for a good meal up north.</p>
			<div class="mt-9 flex flex-col gap-3 sm:flex-row">
				<Button href="/menu" class="rounded-sm border-0 bg-ember-800 px-7 py-4 text-base font-extrabold text-white hover:bg-ember-700 focus:ring-ember-700">
					See the menu <ArrowRightOutline class="ms-2 h-5 w-5" />
				</Button>
				<Button href={business.maps} target="_blank" rel="noreferrer" class="rounded-sm border border-tan-100/50 bg-bark-950/65 px-7 py-4 text-base font-extrabold text-white hover:bg-tan-100 hover:text-bark-950 focus:ring-tan-300">
					<MapPinOutline class="me-2 h-5 w-5" /> Get directions
				</Button>
			</div>
		</div>
	</div>
</section>

<section class="bg-bark-950 pb-14 text-white">
	<div class="mx-auto grid max-w-7xl gap-px overflow-hidden rounded-sm border border-tan-300/20 bg-tan-300/20 sm:grid-cols-3">
		{#each highlights as item, index}
			<article class="bg-bark-900 p-7 lg:p-9">
				<p class="mb-4 font-display text-4xl font-bold text-ember-700">0{index + 1}</p>
				<h2 class="font-display text-2xl font-bold text-tan-100">{item.title}</h2>
				<p class="mt-3 text-sm leading-6 text-tan-200/80">{item.body}</p>
			</article>
		{/each}
	</div>
</section>

<section class="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
	<div class="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
		<div class="relative">
			<img src="/images/bear-trail-exterior.jpg" alt="The rustic wood exterior and bear sign at Animal's Bear Trail" class="photo-frame aspect-[4/5] w-full rounded-sm object-cover lg:aspect-[5/6]" loading="lazy" />
			<div class="absolute -bottom-7 -right-2 max-w-[15rem] rounded-sm bg-ember-800 p-6 text-white shadow-2xl sm:-right-7">
				<FireOutline class="h-8 w-8 text-tan-200" />
				<p class="mt-3 font-display text-2xl font-bold">Kitchen open until 8 PM</p>
				<p class="mt-2 text-sm text-tan-100/85">Come hungry. Leave happy.</p>
			</div>
		</div>

		<div class="lg:pl-8">
			<p class="text-xs font-extrabold uppercase tracking-[0.22em] text-ember-800">A true Northwoods stop</p>
			<h2 class="display-heading mt-4 text-4xl leading-tight text-bark-950 sm:text-5xl">Right off the road.<br />Right on the trail.</h2>
			<div class="torn-rule my-7 max-w-xs"></div>
			<p class="text-lg leading-8 text-bark-700">Animal's Bear Trail is the kind of place where muddy boots fit right in. Park the side-by-side, shake off the snow, and settle in for honest bar food and a cold one.</p>
			<p class="mt-5 leading-7 text-bark-700">Inside, the walls tell the story: Wisconsin sports, trail maps, hunting memories and plenty of regulars. Out back, the woods take over again.</p>
			<a href="/about" class="mt-8 inline-flex items-center gap-2 font-extrabold uppercase tracking-[0.12em] text-ember-800 hover:text-ember-700">Our story <ArrowRightOutline class="h-5 w-5" /></a>
		</div>
	</div>
</section>

<section class="wood-panel px-4 py-20 text-tan-100 sm:px-6 lg:px-8 lg:py-24">
	<div class="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
		<div>
			<div class="flex h-14 w-14 items-center justify-center rounded-sm bg-ember-800"><ClockOutline class="h-7 w-7" /></div>
			<p class="mt-7 text-xs font-extrabold uppercase tracking-[0.22em] text-tan-300">Hours</p>
			<h2 class="display-heading mt-3 text-4xl text-white sm:text-5xl">Pull up a stool.</h2>
			<p class="mt-5 max-w-md leading-7 text-tan-200/80">Bar hours are listed here. The kitchen serves until 8 PM on open days. Holiday and event hours can change, so call ahead before a long ride.</p>
			<a href={business.phoneHref} class="mt-7 inline-flex items-center gap-2 font-bold text-tan-100 underline decoration-ember-700 decoration-2 underline-offset-4 hover:text-white">{business.phone}</a>
		</div>
		<div class="overflow-hidden rounded-sm border border-tan-300/25 bg-bark-950/50">
			{#each hours as row}
				<div class="grid grid-cols-[1fr_auto] gap-6 border-b border-tan-300/15 px-5 py-4 last:border-0 sm:px-7">
					<span class="font-bold text-tan-100">{row.day}</span>
					<span class="text-right text-tan-200/80">{row.hours}</span>
				</div>
			{/each}
		</div>
	</div>
</section>

<section class="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
	<div class="mx-auto max-w-7xl">
		<div class="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
			<div>
				<p class="text-xs font-extrabold uppercase tracking-[0.22em] text-ember-800">Around the bar</p>
				<h2 class="display-heading mt-3 text-4xl text-bark-950 sm:text-5xl">The Bear Trail way.</h2>
			</div>
			<a href={business.facebook} target="_blank" rel="noreferrer" class="font-bold text-ember-800 hover:text-ember-700">More on Facebook →</a>
		</div>
		<div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2">
			<img src="/images/trail-rides.jpg" alt="ATVs parked outside near Highway 64" class="h-72 w-full rounded-sm object-cover lg:col-span-4 lg:row-span-2 lg:h-full" loading="lazy" />
			<img src="/images/backwoods-bar.jpg" alt="The rustic bar shelves and wood interior" class="h-72 w-full rounded-sm object-cover lg:col-span-5" loading="lazy" />
			<img src="/images/french-dip.jpg" alt="A hearty French dip sandwich and au jus served at the bar" class="h-72 w-full rounded-sm object-cover lg:col-span-3" loading="lazy" />
			<img src="/images/facebook-cover.jpg" alt="Friends in animal hats having fun together inside Animal's Bear Trail" class="h-72 w-full rounded-sm object-cover lg:col-span-8" loading="lazy" />
		</div>
	</div>
</section>

<section class="bg-ember-800 px-4 py-14 text-white sm:px-6 lg:px-8">
	<div class="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 md:flex-row md:items-center">
		<div class="flex items-start gap-5">
			<BeerMugEmptyOutline class="mt-1 h-10 w-10 shrink-0 text-tan-200" />
			<div><p class="display-heading text-3xl">Your next trail stop is waiting.</p><p class="mt-2 text-tan-100/80">Find us on Highway 64 in Mountain, Wisconsin.</p></div>
		</div>
		<Button href={business.maps} target="_blank" rel="noreferrer" class="rounded-sm border-0 bg-tan-100 px-7 py-4 font-extrabold text-bark-950 hover:bg-white focus:ring-tan-300">Get directions</Button>
	</div>
</section>
