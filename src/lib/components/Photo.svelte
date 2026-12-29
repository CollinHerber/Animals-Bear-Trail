<script lang="ts">
	const photos = {
		'bar-interior': [2000, 1126, 'Inside the pine-paneled bar at Animal’s Bear Trail'],
		'backwoods-bar': [1500, 2000, 'Bar shelves and memorabilia under the knotty pine ceiling'],
		'bear-trail-exterior': [1500, 2000, 'The wood storefront and projecting bear sign along Highway 64'],
		'facebook-cover': [949, 960, 'Friends in animal hats posing with the bear inside the bar'],
		'trail-rides': [1500, 2000, 'A side-by-side, a riding mower and an ATV parked by Highway 64'],
		'french-dip': [2000, 2000, 'French dip sandwich with a cup of au jus'],
		'menu-back': [
			1572,
			2048,
			'Sample appetizer list with fries, chips, cheese curds, mushrooms, wings and other bites'
		]
	} as const;
	let {
		name,
		sizes = '(max-width: 750px) 100vw, 48vw',
		priority = false,
		decorative = false,
		ready
	}: {
		name: keyof typeof photos;
		sizes?: string;
		priority?: boolean;
		decorative?: boolean;
		ready?: () => void;
	} = $props();
	let widths = $derived(
		name === 'facebook-cover'
			? [480, 949]
			: name === 'menu-back'
				? [480]
				: name === 'french-dip' || name === 'bear-trail-exterior'
					? [640, 800, 960, 1440]
					: [640, 960, 1440]
	);
</script>

<img
	src={'/art/' + name + '-' + widths[0] + '.webp'}
	srcset={widths.map((w) => '/art/' + name + '-' + w + '.webp ' + w + 'w').join(', ')}
	{sizes}
	width={photos[name][0]}
	height={photos[name][1]}
	alt={decorative ? '' : photos[name][2]}
	loading={priority ? 'eager' : 'lazy'}
	fetchpriority={priority ? 'high' : 'auto'}
	onload={ready}
/>

<style>
	img {
		width: 100%;
		height: 100%;
		display: block;
		object-fit: cover;
		object-position: var(--focus, center);
	}
</style>
