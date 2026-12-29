<script lang="ts">
	import { business } from '#lib/site.ts';
	import Photo from '#lib/components/Photo.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Parking from '#lib/components/Parking.svelte';
</script>

<svelte:head>
	<title>About | Animal's Bear Trail Bar in Mountain, WI</title>
	<meta
		name="description"
		content="Step inside Animal’s Bear Trail, a Northwoods bar and grill for locals, riders and families on Highway 64 in Mountain, Wisconsin."
	/>
</svelte:head>

<section class="sheet">
	<div class="wrap split">
		<div class="print"><Photo name="facebook-cover" priority /></div>
		<div>
			<p class="eyebrow">About the Bear Trail</p>
			<h1 class="title big">Hats <em>optional.</em></h1>
			<p class="copy">
				We’re the bar with the bear out front on Highway 64 in Mountain, Wisconsin. As you can see, we keep
				the dress code pretty simple.
			</p>
			<a class="link" href={business.facebook}>More on Facebook <Icon name="arrow" /></a>
		</div>
	</div>
</section>
<section class="timber">
	<div class="wrap split">
		<div>
			<p class="eyebrow">Inside Animal’s</p>
			<h2 class="title">Pull up a stool.</h2>
			<p class="copy">
				There’s a fish overhead, green and gold on the walls and a lot of knotty pine. Look up from your
				basket of curds and you’ll probably spot something you missed the first time.
			</p>
			<p class="copy">
				Some folks come straight off the ATV or snowmobile trails. Others live just down the road. Bring the
				kids, the crew or just yourself.
			</p>
			<a class="link" href="/menu">See the menu <Icon name="arrow" /></a>
		</div>
		<div class="inside"><Photo name="backwoods-bar" /></div>
	</div>
</section>
<section class="wrap parking">
	<p class="eyebrow">Out front</p>
	<h2 class="title">Nice <em>ride.</em></h2>
	<Parking />
	<div class="actions">
		<a class="btn" href={business.maps}><Icon name="map" />Get directions</a>
		<a class="btn secondary" href={business.phoneHref}><Icon name="phone" />Call ahead</a>
	</div>
</section>

<style>
	.print {
		aspect-ratio: 949/960;
	}
	.link {
		margin-top: 20px;
	}
	.inside {
		aspect-ratio: 1.14;
		--focus: 50% 44%;
		clip-path: polygon(0 3%, 54% 1%, 52% 2%, 100% 0, 97% 100%, 66% 98%, 65% 99%, 2% 97%);
	}
	.parking {
		padding-block: clamp(50px, 6vw, 90px);
		max-width: 1080px;
	}
	.actions {
		margin-top: 36px;
	}
	@media (max-width: 750px) {
		.sheet .split {
			display: flex;
			flex-direction: column-reverse;
			gap: 28px;
			align-items: start;
		}
		.print {
			width: 94%;
			margin: auto;
		}
		.title.big {
			font-size: clamp(2.5rem, 11vw, 4rem);
		}
		.actions a {
			flex: 1;
			padding: 0 6px;
			font-size: 0.83rem;
		}
	}
</style>
