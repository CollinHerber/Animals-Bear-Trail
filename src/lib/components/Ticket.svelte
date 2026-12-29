<script lang="ts">
	import { onMount } from 'svelte';
	import Claw from './Claw.svelte';
	let ready = $state(false),
		torn = $state(false);
	let drag = $state(0),
		startX = 0;
	let dragging = false,
		ignoreClick = false;
	onMount(() => {
		ready = true;
	});
	function begin(e: PointerEvent) {
		if (torn || !e.isPrimary || e.button !== 0) return;
		(e.currentTarget as HTMLButtonElement).setPointerCapture(e.pointerId);
		startX = e.clientX;
		dragging = true;
		ignoreClick = false;
	}
	function scratch(e: PointerEvent) {
		if (!dragging || !e.isPrimary) return;
		const fraction = Math.abs(e.clientX - startX) / (e.currentTarget as HTMLElement).clientWidth;
		drag = Math.max(drag, Math.min(1, fraction * 1.7));
		if (drag >= 0.8) {
			torn = true;
			ignoreClick = true;
			dragging = false;
			drag = 0;
		}
	}
	function release() {
		dragging = false;
		drag = 0;
	}
	function toggle(e: MouseEvent) {
		if (!ignoreClick || e.detail === 0) torn = !torn;
		ignoreClick = false;
	}
</script>

{#if ready}
	<button
		class={{ torn }}
		style:--pull={drag}
		aria-pressed={torn}
		aria-label={torn ? 'Guard your curds. Tap to mend the ticket' : 'House rule. Swipe or tap to tear'}
		onpointerdown={begin}
		onpointermove={scratch}
		onpointerup={release}
		onpointercancel={release}
		onclick={toggle}
	>
		<span class="bottom">
			<svg viewBox="0 0 96 82" width="66" aria-hidden="true" fill="currentColor">
				<path d="M14 62Q23 33 50 33Q75 34 83 67Q82 81 65 78Q48 72 30 78Q12 81 14 62Z" />
				{#each [10, 29, 48, 67, 86] as x}
					<ellipse cx={x} cy={13 + Math.abs(48 - x) * 0.31} rx="8" ry="12" />
				{/each}
			</svg>
			<span>Guard your curds.<small>Tap to mend the ticket</small></span>
		</span>
		{#each [0, 1, 2, 3, 4] as i}
			<span class="piece" style={'--n:' + i + ';--from:' + (i * 24 - 18) + '%;--to:' + (i * 24 + 6.5) + '%'}>
				<Claw /><span>House rule <small>Swipe or tap to tear</small></span>
			</span>
		{/each}
	</button>
{/if}

<style>
	button {
		position: relative;
		display: block;
		width: 100%;
		height: 106px;
		background: var(--gold);
		color: var(--ink);
		overflow: hidden;
		isolation: isolate;
		touch-action: pan-y pinch-zoom;
		user-select: none;
		-webkit-user-select: none;
		transform: rotate(-1deg);
		clip-path: polygon(0 0, 100% 0, 100% 39%, 98% 50%, 100% 61%, 100% 100%, 0 100%, 0 61%, 2% 50%, 0 39%);
	}
	button:focus-visible {
		outline-offset: -6px;
	}
	.bottom,
	.piece {
		display: flex;
		gap: 18px;
		align-items: center;
		justify-content: center;
		inset: 0;
		position: absolute;
		font: 700 1.55rem/1.25 var(--display);
		text-transform: uppercase;
		letter-spacing: 0.025em;
	}
	small {
		display: block;
		font-size: 0.83rem;
		letter-spacing: 0.1em;
		margin-top: 4px;
	}
	.piece {
		background: linear-gradient(#20392df0, #20392df0), url('/art/paper.webp');
		color: var(--cream);
		clip-path: polygon(
			calc(var(--from) + 17%) 0,
			calc(var(--to) + 17%) 0,
			calc(var(--to) + 10%) 44%,
			calc(var(--to) + 11%) 42%,
			var(--to) 100%,
			var(--from) 100%,
			calc(var(--from) + 11%) 42%,
			calc(var(--from) + 10%) 44%
		);
		transform: translate(calc(var(--pull) * -25%), calc(var(--pull) * 117%));
		transition: transform 0.32s ease-out;
		transition-delay: calc(var(--n) * 32ms);
	}
	button:active .piece {
		transition-duration: 95ms;
	}
	.piece:after {
		position: absolute;
		content: '';
		inset: 7px 16px;
		border: 1px dashed #ffe6bc88;
	}
	.piece :global(svg) {
		color: var(--gold);
	}
	.torn .piece {
		transform: translate(-25%, 129%);
		transition-duration: 0.44s;
		transition-timing-function: cubic-bezier(0.63, 0.02, 0.4, 1);
	}
	@media (prefers-reduced-motion: reduce) {
		button:not(.torn) .piece {
			transform: none;
		}
	}
</style>
