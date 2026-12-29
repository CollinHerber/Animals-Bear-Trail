<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { business } from '#lib/site.ts';
	import Coaster from './Coaster.svelte';
	import Icon from './Icon.svelte';
	let sticky = $state(false);
	let footer: HTMLElement;
	onMount(() => {
		function check() {
			const anchor = document.getElementById('main-actions');
			sticky =
				window.innerWidth <= 750 &&
				(anchor ? anchor.getBoundingClientRect().bottom < 0 : window.scrollY > 200) &&
				footer.getBoundingClientRect().top > window.innerHeight - 64;
		}
		check();
		window.addEventListener('scroll', check, { passive: true });
		window.addEventListener('resize', check);
		return () => {
			window.removeEventListener('scroll', check);
			window.removeEventListener('resize', check);
		};
	});
</script>

<footer class="timber" bind:this={footer}>
	<div class="wrap">
		<div>
			<p class="brand">Animal’s Bear Trail</p>
			<p>Bar &amp; Grill · Mountain, Wisconsin</p>
			<a href={business.facebook} class="link">Follow on Facebook <Icon name="arrow" /></a>
		</div>
		<div>
			<a class="place" href={business.maps}>{business.address}<br />{business.cityState}</a>
			<a class="phone" href={business.phoneHref}>{business.phone}</a>
			<a class="link" href="/#hours">Hours &amp; directions <Icon name="arrow" /></a>
		</div>
		<Coaster />
	</div>
	<p class="fine">
		© {new Date().getFullYear()}
		{business.name}. Holiday hours and menu availability can change. Call before a long ride.
	</p>
</footer>
{#if sticky}
	<nav aria-label="Quick links" class="timber">
		{#if page.url.pathname === '/menu'}
			<a href="/#hours"><Icon name="clock" />Hours</a>
		{:else}
			<a href="/menu"><Icon name="menu" />Menu</a>
		{/if}
		<a href={business.maps}><Icon name="map" />Directions</a>
		<a href={business.phoneHref}><Icon name="phone" />Call</a>
	</nav>
{/if}

<style>
	footer {
		border-top: 5px solid var(--gold);
	}
	.wrap {
		display: grid;
		grid-template-columns: 1.25fr 1fr 0.65fr;
		gap: 5%;
		align-items: center;
		padding-block: 55px;
		font-size: 1.12rem;
	}
	.brand {
		font: 700 clamp(1.9rem, 3.3vw, 3.6rem)/1.1 var(--display);
		text-transform: uppercase;
		margin-bottom: 8px;
	}
	.place,
	.phone {
		display: block;
		width: fit-content;
		min-height: 44px;
	}
	.phone {
		font: 700 1.45rem var(--display);
		margin-top: 10px;
	}
	.place:hover,
	.phone:hover {
		text-decoration: underline;
	}
	.fine {
		border-top: 1px solid #fff2cf3d;
		text-align: center;
		padding: 20px 6%;
		font-size: 0.92rem;
	}
	nav {
		display: flex;
		position: fixed;
		inset: auto 0 0;
		z-index: 10;
		padding-bottom: env(safe-area-inset-bottom);
		border-top: 2px solid var(--gold);
		animation: up 0.2s ease-out;
	}
	nav a {
		display: flex;
		flex: 1;
		justify-content: center;
		align-items: center;
		text-transform: uppercase;
		min-height: 58px;
		gap: 6px;
		font: 600 0.96rem var(--display);
	}
	nav a:nth-child(2) {
		flex: 1.38;
		background: var(--gold);
		color: var(--ink);
	}
	@keyframes up {
		from {
			transform: translateY(100%);
		}
	}
	@media (max-width: 750px) {
		.wrap {
			grid-template-columns: 1fr;
			gap: 24px;
			text-align: center;
			padding-block: 38px;
		}
		.phone,
		.place {
			margin-inline: auto;
		}
	}
</style>
