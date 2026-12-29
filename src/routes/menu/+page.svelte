<script lang="ts">
	import { getContext } from 'svelte';
	import { business, menu, kitchenTime, type schedule } from '#lib/site.ts';
	import Photo from '#lib/components/Photo.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Ticket from '#lib/components/Ticket.svelte';
	const current = getContext<() => ReturnType<typeof schedule>>('hours');
</script>

<svelte:head>
	<title>Menu | Animal's Bear Trail Bar &amp; Grill</title>
	<meta
		name="description"
		content="See bar food favorites at Animal’s Bear Trail in Mountain, Wisconsin. Check kitchen hours and call for today’s specials and prices."
	/>
</svelte:head>

<section class="wrap split">
	<div class="list">
		<p class="eyebrow">Animal’s Bear Trail</p>
		<h1 class="title big">Menu</h1>
		<a class="kitchen" href="/#hours"><Icon name="clock" />{current().kitchen} · View hours</a>
		<p>
			Some of our regulars’ favorites. The kitchen closes at {kitchenTime} on open days. Selection and prices can
			change.
		</p>
		{#each menu as group}
			<h2>{group.title}</h2>
			<ul>
				{#each group.items as item}
					<li>{item}</li>
				{/each}
			</ul>
		{/each}
	</div>
	<div class="side">
		<figure class="print">
			<div class="plate"><Photo name="french-dip" priority /></div>
			<figcaption>French dip <span>Don’t forget the dunk.</span></figcaption>
		</figure>
		<div class="ticket"><Ticket /></div>
		<a class="btn" href={business.phoneHref}><Icon name="phone" />Call for today’s specials</a>
	</div>
</section>

<section class="sheet">
	<div class="wrap split">
		<div>
			<p class="eyebrow">From the board</p>
			<h2 class="title">Sample appetizer menu</h2>
			<p class="copy">
				Prices and items in this photo may be out of date. Give us a ring at <a href={business.phoneHref}
					>{business.phone}</a
				> for today’s lineup.
			</p>
			<a class="link" href="/images/menu-back.jpg" target="_blank" rel="noreferrer"
				>Open full-size photo <Icon name="arrow" /></a
			>
		</div>
		<a
			class="sample print"
			aria-label="Open full-size sample appetizer menu in a new tab"
			href="/images/menu-back.jpg"
			target="_blank"
			rel="noreferrer"><Photo name="menu-back" sizes="300px" /></a
		>
	</div>
</section>

<style>
	.split {
		align-items: start;
	}
	h1 {
		margin: 0.15em 0;
	}
	.kitchen {
		display: inline-flex;
		gap: 9px;
		align-items: center;
		font-weight: 700;
		color: var(--red);
		min-height: 44px;
		text-decoration: underline;
		text-underline-offset: 4px;
	}
	.list p:not(.eyebrow) {
		font-size: 1.1rem;
	}
	h2:not(.title) {
		font: 700 clamp(1.5rem, 2.5vw, 2.3rem) var(--display);
		text-transform: uppercase;
		color: var(--red);
		border-bottom: 4px double var(--red);
		margin: 24px 0 4px;
		padding-bottom: 6px;
	}
	li {
		font-size: 1.19rem;
		padding: 6px 0;
		border-bottom: 1px dashed #49382970;
		font-weight: 700;
	}
	.side {
		display: grid;
		gap: 30px;
		justify-items: center;
	}
	figure {
		width: 95%;
		transform: rotate(2.5deg);
	}
	.plate {
		aspect-ratio: 1.1;
		--focus: 50% 62%;
	}
	figcaption {
		padding: 14px 3px 6px;
		text-align: center;
		font: 700 1.26rem var(--display);
		text-transform: uppercase;
		color: var(--red);
	}
	figcaption span {
		font:
			500 1rem Barlow,
			sans-serif;
		color: var(--ink);
		text-transform: none;
		margin-left: 12px;
	}
	.ticket {
		width: 94%;
		min-height: 106px;
	}
	.sheet .split {
		align-items: center;
	}
	.sample {
		max-width: 330px;
		justify-self: center;
		aspect-ratio: 1572/2048;
	}
	.copy a {
		text-decoration: underline;
		font-weight: 700;
	}
	.link {
		margin-top: 14px;
	}
	@media (max-width: 750px) {
		figcaption span {
			display: block;
			margin: 4px 0 0;
		}
		.list li {
			font-size: 1.12rem;
		}
		.sample {
			width: 80%;
		}
	}
</style>
