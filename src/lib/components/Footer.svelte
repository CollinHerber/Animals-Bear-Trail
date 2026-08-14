<script lang="ts">
	import { ClockOutline, FacebookSolid, MapPinOutline, PhoneOutline } from 'flowbite-svelte-icons';
	import { business } from '$lib/site';
</script>

<footer class="wood-panel border-t-4 border-ember-800 text-tan-100">
	<div class="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
		<div>
			<div class="flex items-center gap-3">
				<img src="/brand-mark.png" alt="" class="h-16 w-16 rounded-sm" />
				<div>
					<p class="font-display text-2xl font-bold text-white">Animal's Bear Trail</p>
					<p class="text-xs font-bold uppercase tracking-[0.2em] text-tan-300">Bar & Grill · Mountain, Wisconsin</p>
				</div>
			</div>
			<p class="mt-5 max-w-sm text-sm leading-6 text-tan-200">Cold drinks, good food and true Northwoods hospitality—right where Highway 64 meets the trail.</p>
		</div>

		<div>
			<p class="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-tan-300">Find your way</p>
			<div class="space-y-4 text-sm">
				<a href={business.maps} target="_blank" rel="noreferrer" class="flex items-start gap-3 hover:text-white">
					<MapPinOutline class="mt-0.5 h-5 w-5 shrink-0 text-tan-300" />
					<span>{business.address}<br />{business.cityState}</span>
				</a>
				<a href={business.phoneHref} class="flex items-center gap-3 hover:text-white"><PhoneOutline class="h-5 w-5 text-tan-300" /> {business.phone}</a>
				<p class="flex items-center gap-3"><ClockOutline class="h-5 w-5 text-tan-300" /> Kitchen open until 8 PM</p>
			</div>
		</div>

		<div>
			<p class="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-tan-300">Stay on the trail</p>
			<a href={business.facebook} target="_blank" rel="noreferrer" class="inline-flex items-center gap-3 rounded-sm border border-tan-300/40 px-5 py-3 font-bold hover:bg-tan-100 hover:text-bark-950">
				<FacebookSolid class="h-5 w-5" /> Follow on Facebook
			</a>
			<p class="mt-6 text-xs leading-5 text-tan-300/80">Hours and menu availability can change for holidays and events. Give us a call before a long ride.</p>
		</div>
	</div>
	<div class="border-t border-tan-300/15 px-4 py-5 text-center text-xs text-tan-300/70">© {new Date().getFullYear()} Animal's Bear Trail Bar. All rights reserved.</div>
</footer>
