<script lang="ts">
	import { Button } from 'flowbite-svelte';
	import { MapPinOutline, PhoneOutline } from 'flowbite-svelte-icons';
	import { business } from '$lib/site';
</script>

<svelte:head>
	<title>About | Animal's Bear Trail Bar in Mountain, WI</title>
	<meta name="description" content="Meet Animal's Bear Trail, a friendly, rustic bar and grill on Highway 64 in Mountain, Wisconsin—welcoming locals, families and trail riders alike." />
</svelte:head>

<section class="wood-panel relative overflow-hidden px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28">
	<div class="absolute right-[-8rem] top-[-8rem] h-96 w-96 rounded-full bg-ember-800/25 blur-3xl"></div>
	<div class="relative mx-auto max-w-5xl text-center">
		<p class="text-xs font-extrabold uppercase tracking-[0.24em] text-tan-300">About the Bear Trail</p>
		<h1 class="display-heading mx-auto mt-5 max-w-4xl text-5xl leading-[0.98] sm:text-7xl">The kind of place you hope to find up north.</h1>
		<p class="mx-auto mt-7 max-w-2xl text-lg leading-8 text-tan-200">No dress code. No fuss. Just a warm bar, a good meal and people who are glad you made the stop.</p>
	</div>
</section>

<section class="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
	<div class="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
		<div class="grid grid-cols-2 gap-4">
			<img src="/images/bear-trail-exterior.jpg" alt="Animal's Bear Trail exterior in the Wisconsin Northwoods" class="photo-frame col-span-2 aspect-[16/10] w-full rounded-sm object-cover" />
			<img src="/images/backwoods-bar.jpg" alt="Wood bar and shelves inside Animal's Bear Trail" class="aspect-square w-full rounded-sm object-cover" loading="lazy" />
			<img src="/images/trail-rides.jpg" alt="Off-road vehicles parked outside the trail-side bar" class="aspect-square w-full rounded-sm object-cover" loading="lazy" />
		</div>
		<div class="lg:pl-8">
			<p class="text-xs font-extrabold uppercase tracking-[0.22em] text-ember-800">Backwoods by nature</p>
			<h2 class="display-heading mt-4 text-4xl leading-tight sm:text-5xl">A local bar with a trail-running heart.</h2>
			<div class="torn-rule my-7 max-w-xs"></div>
			<p class="text-lg leading-8 text-bark-700">Sitting along State Highway 64 in Mountain, Animal's Bear Trail is woven into the rhythm of the Northwoods. Riders stop in after a day on the trails. Hunters trade stories. Locals catch up. Travelers find the kind of welcome that makes a place memorable.</p>
			<p class="mt-5 leading-7 text-bark-700">The room is unapologetically Wisconsin: knotty pine, Packers green and gold, trail signs, wildlife and a bar that feels lived in. It is casual, a little wild around the edges, and proud of it.</p>
		</div>
	</div>
</section>

<section class="bg-tan-100 px-4 py-20 sm:px-6 lg:px-8">
	<div class="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
		<article class="rounded-sm border border-tan-300 bg-tan-50 p-8">
			<p class="font-display text-3xl font-bold text-ember-800">Riders welcome</p>
			<p class="mt-4 leading-7 text-bark-700">ATV, UTV and snowmobile traffic is part of the place. Come dusty, muddy or snow-covered.</p>
		</article>
		<article class="rounded-sm border border-tan-300 bg-tan-50 p-8">
			<p class="font-display text-3xl font-bold text-ember-800">Food that lands</p>
			<p class="mt-4 leading-7 text-bark-700">Hearty bar favorites, crispy baskets and cold drinks made for a full day outside.</p>
		</article>
		<article class="rounded-sm border border-tan-300 bg-tan-50 p-8">
			<p class="font-display text-3xl font-bold text-ember-800">Everybody fits</p>
			<p class="mt-4 leading-7 text-bark-700">Regulars, families, first-timers and groups all share the same laid-back room.</p>
		</article>
	</div>
</section>

<section class="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
	<div class="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
		<div>
			<p class="text-xs font-extrabold uppercase tracking-[0.22em] text-ember-800">Good times live here</p>
			<h2 class="display-heading mt-4 text-4xl leading-tight sm:text-5xl">More than a stop on the map.</h2>
			<p class="mt-6 text-lg leading-8 text-bark-700">Animal's Bear Trail has the easygoing spirit of a place where the people matter as much as the food. Drop in for lunch, stay for the stories, and you may leave knowing somebody new.</p>
			<div class="mt-8 flex flex-col gap-3 sm:flex-row">
				<Button href={business.maps} target="_blank" rel="noreferrer" class="rounded-sm border-0 bg-ember-800 px-6 py-4 font-extrabold text-white hover:bg-ember-700 focus:ring-ember-700"><MapPinOutline class="me-2 h-5 w-5" /> Directions</Button>
				<Button href={business.phoneHref} class="rounded-sm border border-bark-700 bg-transparent px-6 py-4 font-extrabold text-bark-950 hover:bg-bark-950 hover:text-white focus:ring-tan-300"><PhoneOutline class="me-2 h-5 w-5" /> Call ahead</Button>
			</div>
		</div>
		<img src="/images/facebook-cover.jpg" alt="A group of friends in animal hats smiling together at Animal's Bear Trail" class="photo-frame aspect-square w-full rounded-sm object-cover" loading="lazy" />
	</div>
</section>
