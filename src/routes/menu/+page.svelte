<script lang="ts">
	import { Button } from 'flowbite-svelte';
	import { BowlFoodOutline, BurgerOutline, ClockOutline, PhoneOutline } from 'flowbite-svelte-icons';
	import { business } from '$lib/site';

	const menuGroups = [
		{
			title: 'Baskets & bites',
			icon: BowlFoodOutline,
			items: ['Homemade fries & chips', 'Wisconsin cheese curds', 'Onion rings & mushrooms', 'Jalapeño poppers', 'Mini tacos & wings']
		},
		{
			title: 'Hearty favorites',
			icon: BurgerOutline,
			items: ['Hot sandwiches', 'Burgers & baskets', 'French dip', 'Daily specials', 'Trail-day comfort food']
		}
	];
</script>

<svelte:head>
	<title>Menu | Animal's Bear Trail Bar & Grill</title>
	<meta name="description" content="See the menu photos and bar-food favorites at Animal's Bear Trail in Mountain, WI. The kitchen is open until 8 PM on open days." />
</svelte:head>

<section class="relative isolate overflow-hidden bg-bark-950 px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28">
	<img src="/images/french-dip.jpg" alt="" class="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-45" />
	<div class="absolute inset-0 -z-10 bg-gradient-to-r from-bark-950 via-bark-950/90 to-ember-900/60"></div>
	<div class="mx-auto max-w-7xl">
		<p class="text-xs font-extrabold uppercase tracking-[0.24em] text-tan-300">Bar food done right</p>
		<h1 class="display-heading mt-5 max-w-3xl text-5xl leading-[0.96] sm:text-7xl">Come hungry.<br />We can handle it.</h1>
		<p class="mt-7 max-w-2xl text-lg leading-8 text-tan-100">Hearty baskets, fried Wisconsin favorites, sandwiches and rotating specials for wherever the trail took you today.</p>
		<div class="mt-8 inline-flex items-center gap-3 rounded-sm bg-ember-800 px-5 py-3 font-extrabold"><ClockOutline class="h-5 w-5" /> Kitchen open until 8 PM</div>
	</div>
</section>

<section class="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
	<div class="mx-auto max-w-7xl">
		<div class="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
			<div>
				<p class="text-xs font-extrabold uppercase tracking-[0.22em] text-ember-800">What you'll find</p>
				<h2 class="display-heading mt-4 text-4xl leading-tight sm:text-5xl">Northwoods comfort, no tiny portions.</h2>
				<p class="mt-6 leading-7 text-bark-700">The menu leans into familiar bar-and-grill favorites with plenty of crispy, shareable options. Offerings, specials and prices can change, so call for today's lineup.</p>
				<Button href={business.phoneHref} class="mt-8 rounded-sm border-0 bg-ember-800 px-6 py-4 font-extrabold text-white hover:bg-ember-700 focus:ring-ember-700"><PhoneOutline class="me-2 h-5 w-5" /> {business.phone}</Button>
			</div>

			<div class="grid gap-5 sm:grid-cols-2">
				{#each menuGroups as group}
					<article class="rounded-sm border border-tan-300 bg-tan-100 p-7">
						<div class="flex h-12 w-12 items-center justify-center rounded-sm bg-bark-950 text-tan-200"><svelte:component this={group.icon} class="h-6 w-6" /></div>
						<h3 class="mt-5 font-display text-2xl font-bold text-bark-950">{group.title}</h3>
						<ul class="mt-5 space-y-3 text-bark-700">
							{#each group.items as item}<li class="flex gap-3"><span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ember-800"></span>{item}</li>{/each}
						</ul>
					</article>
				{/each}
			</div>
		</div>
	</div>
</section>

<section class="wood-panel px-4 py-20 text-tan-100 sm:px-6 lg:px-8 lg:py-24">
	<div class="mx-auto max-w-7xl">
		<div class="mx-auto max-w-3xl text-center">
			<p class="text-xs font-extrabold uppercase tracking-[0.22em] text-tan-300">Menu photo</p>
			<h2 class="display-heading mt-4 text-4xl text-white sm:text-5xl">A look at the board.</h2>
			<p class="mt-5 leading-7 text-tan-200/80">This public menu photo shows the style of food served at Animal's Bear Trail. It may not reflect current prices or availability—call the bar for today's menu and specials.</p>
		</div>
		<div class="mx-auto mt-10 max-w-4xl">
			<a href="/images/menu-back.jpg" target="_blank" class="block rounded-sm bg-tan-50 p-3 shadow-2xl transition-transform hover:scale-[1.01]" aria-label="Open the full menu photo in a new tab">
				<img src="/images/menu-back.jpg" alt="Photographed Animal's appetizer menu listing fries, chips, cheese curds, onion rings, mushrooms, poppers, mini tacos and wings" class="h-auto w-full rounded-sm" loading="lazy" />
			</a>
			<p class="mt-4 text-center text-xs text-tan-300/75">Select the photo to open it full size. Prices shown in the photo may be outdated.</p>
		</div>
	</div>
</section>

<section class="px-4 py-20 sm:px-6 lg:px-8">
	<div class="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
		<img src="/images/french-dip.jpg" alt="French dip sandwich with au jus served at the bar" class="photo-frame aspect-[4/3] w-full rounded-sm object-cover" loading="lazy" />
		<div>
			<p class="text-xs font-extrabold uppercase tracking-[0.22em] text-ember-800">Today's good stuff</p>
			<h2 class="display-heading mt-4 text-4xl leading-tight sm:text-5xl">Ask what's cooking.</h2>
			<p class="mt-6 text-lg leading-8 text-bark-700">Daily specials and availability are part of the fun. For the most current menu, the fastest answer comes straight from the bar.</p>
			<a href={business.phoneHref} class="mt-8 inline-flex items-center gap-2 font-extrabold uppercase tracking-[0.12em] text-ember-800 hover:text-ember-700"><PhoneOutline class="h-5 w-5" /> Call {business.phone}</a>
		</div>
	</div>
</section>
