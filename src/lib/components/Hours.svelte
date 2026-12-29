<script lang="ts">
	import { getContext, onMount } from 'svelte';
	import { business, hours, kitchenTime, type schedule } from '#lib/site.ts';
	import Icon from './Icon.svelte';
	import Photo from './Photo.svelte';
	const current = getContext<() => ReturnType<typeof schedule>>('hours');
	let badge: HTMLDivElement;
	let stamp = $state(false);
	onMount(() => {
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					stamp = true;
					observer.disconnect();
				}
			},
			{ threshold: 0.65 }
		);
		observer.observe(badge);
		return () => observer.disconnect();
	});
</script>

<div class="today">
	<div class="wrap">
		<p><Icon name="beer" />{current().bar}</p>
		<p><Icon name="menu" />{current().kitchen}</p>
		<a href="/#hours">Full hours <Icon name="down" /></a>
	</div>
</div>
<section id="hours" class="wrap split">
	<div>
		<div class="print">
			<Photo name="bear-trail-exterior" />
			<div class={['highway', { stamp }]} bind:this={badge} aria-hidden="true">
				<span>Wisconsin</span><b>64</b>
			</div>
		</div>
		<a class="address" href={business.maps}><Icon name="map" />{business.address}, {business.cityState}</a>
	</div>
	<div>
		<p class="eyebrow">Hours &amp; directions</p>
		<h2 class="title">Look for the bear <em>on 64.</em></h2>
		<table aria-label="Regular bar hours, Central time">
			<tbody>
				{#each hours as row, i}
					<tr class={{ current: current().serviceDay === i }}>
						<th scope="row"
							>{row.day}{#if i === current().today}<small>Today</small>{/if}</th
						>
						<td>{row.hours}</td>
					</tr>
				{/each}
			</tbody>
		</table>
		<p class="note">
			<strong>Kitchen closes at {kitchenTime} on open days.</strong> Regular hours are Central time. Holidays
			and events can change things, so <a href={business.phoneHref}>call ahead</a> before a long ride.
		</p>
	</div>
</section>

<style>
	.today {
		background: linear-gradient(#781809e0, #781809e0), url(/art/grain.webp);
		background-blend-mode: normal;
		color: #fff3d4;
		position: relative;
		box-shadow:
			0 -3px 0 #381508,
			0 3px 0 #331908;
	}
	.today .wrap,
	.today p,
	.today a,
	.address {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 13px;
	}
	.today .wrap {
		min-height: 79px;
		gap: 0;
		font: 600 clamp(1rem, 1.38vw, 1.34rem)/1.3 var(--display);
		letter-spacing: 0.045em;
		text-transform: uppercase;
	}
	.today :global(svg) {
		color: #ffd179;
		width: 1.4em;
		height: 1.4em;
	}
	.today p {
		padding-inline: clamp(20px, 4vw, 68px);
		border-right: 1px solid #ffe0ad77;
	}
	.today a {
		margin-inline: clamp(20px, 4vw, 68px);
		min-height: 48px;
		font-size: 0.9em;
		text-decoration: underline;
		text-underline-offset: 5px;
	}
	.today a :global(svg) {
		width: 1.1em;
		transition: translate 0.2s;
	}
	.today a:hover :global(svg) {
		translate: 0 4px;
	}
	.print {
		aspect-ratio: 1.22;
		--focus: 32% 42%;
	}
	.highway {
		position: absolute;
		bottom: -18px;
		right: -18px;
		background: var(--ink);
		color: var(--ink);
		width: 20%;
		min-width: 76px;
		max-width: 122px;
		aspect-ratio: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		transform: rotate(8deg);
		border-radius: 6%;
		border: 3px solid var(--cream);
		box-shadow: 2px 4px 3px #210e0740;
		container-type: inline-size;
	}
	.highway:before {
		content: '';
		position: absolute;
		inset: 4%;
		clip-path: polygon(0 0, 100% 0, 100% 65%, 50% 100%, 0 65%);
		background: var(--cream);
		z-index: -1;
	}
	.highway span {
		font: 700 12cqi var(--display);
		text-transform: uppercase;
	}
	.highway b {
		font: 700 52cqi/0.98 var(--display);
		margin-bottom: 15%;
	}
	.stamp {
		animation: stamp 0.28s ease-out;
	}
	@keyframes stamp {
		0% {
			transform: scale(1.38) rotate(-10deg);
			opacity: 0.2;
		}
		75% {
			transform: scale(0.93) rotate(10deg);
		}
	}
	.address {
		margin-top: 28px;
		color: var(--red);
		font-size: 1.08rem;
		font-weight: 700;
		text-decoration: underline;
		text-underline-offset: 4px;
	}
	.address :global(svg) {
		flex-shrink: 0;
	}
	table {
		width: 100%;
		font-size: 1.05rem;
	}
	tr {
		border-bottom: 1px dashed #74563470;
	}
	th,
	td {
		padding: 7px 9px;
		text-align: left;
	}
	td {
		text-align: right;
		font-variant-numeric: tabular-nums;
	}
	.current {
		background: var(--pine);
		color: var(--cream);
	}
	small {
		color: var(--gold);
		font: 600 0.76rem var(--display);
		margin-left: 12px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}
	tr:not(.current) small {
		color: var(--red);
	}
	.note {
		margin-top: 18px;
	}
	.note a {
		color: var(--red);
		text-decoration: underline;
		font-weight: 700;
	}
	@media (max-width: 750px) {
		.today .wrap {
			padding: 10px 0;
			display: grid;
			grid-template-columns: 1fr auto;
			min-height: 83px;
			font-size: 0.96rem;
		}
		.today p {
			padding: 3px 5px 3px 0;
			border: 0;
			justify-content: start;
			gap: 9px;
		}
		.today a {
			grid-area: 1/2/3/3;
			margin: 0;
			border-left: 1px solid #ffe0ad77;
			padding-left: 13px;
			gap: 4px;
			font-size: 0.9rem;
		}
		.today :global(svg) {
			width: 19px;
			height: 19px;
		}
		.split > div:first-child {
			order: 2;
		}
		.print {
			aspect-ratio: 1.5;
		}
		.address {
			font-size: 1rem;
		}
	}
	@media (max-width: 380px) {
		.today .wrap {
			font-size: 0.8rem;
		}
		.today a {
			font-size: 0.75rem;
			padding-left: 6px;
		}
		table {
			font-size: 0.95rem;
		}
		small {
			margin-left: 5px;
		}
	}
</style>
