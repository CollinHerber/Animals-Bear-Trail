<script lang="ts">
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import { business } from '#lib/site.ts';
	import Icon from './Icon.svelte';
	import Claw from './Claw.svelte';
	let open = $state(false);
	let trigger: HTMLElement;
	const links = [
		['/', 'Home'],
		['/menu', 'Menu'],
		['/#hours', 'Hours'],
		['/about', 'About']
	];
	afterNavigate(() => {
		open = false;
	});
	function dismiss() {
		if (open) {
			open = false;
			trigger.focus();
		}
	}
</script>

<svelte:window
	onkeydown={(e) => {
		if (e.key === 'Escape') dismiss();
	}}
/>
<header class="timber">
	<a class="skip" href="#main-content">Skip to content</a>
	<div class="wrap">
		<a class="logo" aria-label="Animal’s Bear Trail home" href="/"
			><Claw /><span>Animal’s <strong>Bear Trail</strong></span></a
		>
		{#snippet linksList()}
			{#each links as [url, label]}
				<a
					href={url}
					aria-current={page.url.pathname + (page.url.hash === '#hours' ? '#hours' : '') === url
						? 'page'
						: undefined}
					onclick={() => (open = false)}>{label}</a
				>
			{/each}
		{/snippet}
		<nav class="desktop" aria-label="Primary">{@render linksList()}</nav>
		<a class="call" href={business.phoneHref}><Icon name="phone" /><span>{business.phone}</span><b>Call</b></a
		>
		<details bind:open>
			<summary class="toggle" bind:this={trigger} aria-label={open ? 'Close navigation' : 'Open navigation'}
				><Icon name={open ? 'close' : 'nav'} /></summary
			>
			<nav id="primary" aria-label="Mobile">{@render linksList()}</nav>
		</details>
	</div>
</header>

<style>
	header {
		position: relative;
		z-index: 5;
		border-bottom: 3px solid var(--gold);
	}
	.wrap,
	nav,
	.logo,
	.call {
		display: flex;
		align-items: center;
	}
	.wrap {
		min-height: 80px;
		justify-content: space-between;
		gap: 18px;
	}
	.logo,
	.call,
	nav {
		font: 700 1.04rem var(--display);
		text-transform: uppercase;
		letter-spacing: 0.06em;
	}
	.logo {
		gap: 10px;
		font-size: clamp(1.04rem, 1.7vw, 1.55rem);
		letter-spacing: 0.01em;
	}
	.logo :global(svg) {
		color: var(--gold);
		transform: rotate(7deg);
		transition: transform 0.24s;
	}
	.logo:hover :global(svg) {
		transform: translate(-2px, 2px) rotate(-4deg);
	}
	.logo strong {
		font-weight: inherit;
	}
	nav {
		gap: clamp(18px, 3.1vw, 52px);
	}
	nav a,
	.call {
		position: relative;
		display: flex;
		align-items: center;
		min-height: 46px;
	}
	nav a:after {
		content: '';
		height: 5px;
		background: var(--gold);
		clip-path: polygon(0 48%, 96% 0, 90% 24%, 100% 45%, 66% 80%, 75% 90%, 4% 100%);
		position: absolute;
		inset: auto -5px 1px;
		transform: scaleX(0);
		transform-origin: left;
		transition: transform 0.16s;
	}
	nav :is(a:hover, a:focus-visible, [aria-current]):after {
		transform: scaleX(1);
	}
	nav [aria-current] {
		color: var(--gold);
	}
	.call {
		color: var(--ink);
		background: var(--gold);
		padding: 0 19px;
		gap: 9px;
		letter-spacing: 0.035em;
		transition: background 0.2s;
	}
	.call:hover {
		background: var(--cream);
	}
	details,
	.call b {
		display: none;
	}
	.skip {
		position: absolute;
		top: -100px;
		left: 10px;
		background: white;
		color: black;
		padding: 0.7em;
		z-index: 2;
	}
	.skip:focus {
		top: 5px;
	}
	@media (max-width: 800px) {
		.wrap {
			min-height: 66px;
			gap: 10px;
			flex-wrap: wrap;
		}
		.call {
			margin-left: auto;
			font-size: 0.95rem;
			padding: 0 12px;
			gap: 5px;
			min-height: 44px;
		}
		.logo {
			gap: 6px;
		}
		.logo :global(svg) {
			width: 39px;
			height: 43px;
		}
		nav.desktop {
			display: none;
		}
		details {
			display: block;
		}
		details nav {
			position: absolute;
			inset: 100% 0 auto;
			padding-block: 12px;
			justify-content: space-evenly;
			background: var(--ink);
			border-bottom: 3px solid var(--gold);
			gap: 10px;
		}
		summary::-webkit-details-marker {
			display: none;
		}
		.toggle {
			cursor: pointer;
			list-style: none;
			display: grid;
			place-items: center;
			width: 44px;
			height: 44px;
		}
		summary:focus-visible {
			outline: 3px solid var(--gold);
		}
		.toggle :global(svg) {
			width: 28px;
			height: 28px;
		}
	}
	@media (max-width: 540px) {
		.call span {
			display: none;
		}
		.call b {
			display: block;
		}
		.call :global(svg) {
			width: 17px;
		}
		.logo {
			font-size: 1rem;
		}
	}
	@media (max-width: 370px) {
		.logo strong {
			display: block;
		}
		.logo {
			line-height: 1.1;
		}
	}
</style>
