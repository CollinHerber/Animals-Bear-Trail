<script lang="ts">
	import { onMount } from 'svelte';
	import Photo from './Photo.svelte';
	import Icon from './Icon.svelte';
	let enabled = $state(false),
		ride = $state(0);
	onMount(() => {
		enabled = true;
	});
</script>

<figure>
	<div class="lot">
		<Photo name="trail-rides" sizes="(max-width: 750px) 100vw, 78vw" />
		{#if enabled}
			<button
				aria-label={ride ? 'Replay the riding mower' : 'Take the riding mower for a spin'}
				onclick={() => ride++}><Icon name="plus" /></button
			>
		{/if}
	</div>
	<figcaption aria-live="polite">
		{#key ride}
			{#if ride}
				<span>Took the lawn way here.</span>
				<div class="drive">
					<svg viewBox="0 0 120 88" aria-hidden="true">
						<g stroke="#201910" stroke-width="3" stroke-linejoin="round">
							<path d="M10 63L34 50H95L109 68H8Z" fill="#e3a52a" />
							<g class="motor">
								<path d="M16 44L10 12Q11 6 19 8L26 27H45V38H29L32 45" fill="#f3b538" />
								<path d="M56 51L48 25M38 29L58 21" />
								<path d="M5 50L9 36H40L48 51H62V24L97 26L107 33V57H5Z" fill="#267048" />
								<path fill="#f3b538" d="M62 32L106 35V41L62 39Z" />
								<path d="M94 44H104M94 49H104M5 50L12 41H36L42 48" fill="none" />
							</g>
							{#each [[27, 64, 21], [94, 71, 14]] as [x, y, r]}
								<g transform={'translate(' + x + ' ' + y + ')'}>
									<g class="wheel"
										><circle {r} fill="#201910" /><circle r={r * 0.62} fill="#f3b538" /><path
											d={'M0 -' + r + 'V' + r + 'M-' + r + ' 0H' + r}
										/></g
									>
								</g>
							{/each}
						</g>
					</svg>
				</div>
			{:else}
				<b>One of these things is taking the scenic route.</b>
			{/if}
		{/key}
	</figcaption>
</figure>

<style>
	.lot {
		aspect-ratio: 2.42;
		position: relative;
		overflow: hidden;
	}
	/* Position the hotspot in the photo's intrinsic 3:4 coordinate space. */
	.lot :global(img) {
		position: absolute;
		left: 0;
		top: 50%;
		height: auto;
		transform: translateY(-44%);
	}
	button {
		position: absolute;
		left: 53%;
		top: 23%;
		transform: translate(-50%, -50%);
		width: 48px;
		height: 48px;
		border: 2px solid var(--cream);
		border-radius: 50%;
		background: #160e08a8;
		display: grid;
		place-items: center;
		color: white;
		transition: background 0.18s;
	}
	button:after {
		content: '';
		position: absolute;
		top: 100%;
		height: 14px;
		border-left: 2px solid var(--cream);
	}
	button:before {
		position: absolute;
		content: '';
		inset: -2px;
		border: 2px solid var(--cream);
		border-radius: 50%;
		animation: signal 1.8s 2;
	}
	button:is(:hover, :focus-visible) {
		background: var(--red);
	}
	figcaption {
		position: relative;
		display: flex;
		align-items: end;
		min-height: 92px;
		padding: 12px 0;
		overflow: hidden;
		border-bottom: 3px solid var(--ink);
		font: 700 clamp(1.14rem, 2.5vw, 2.3rem)/1.14 var(--display);
		text-transform: uppercase;
	}
	span {
		animation: words 2s both;
		color: var(--red);
		max-width: calc(100% - 108px);
	}
	.drive {
		position: absolute;
		inset: auto 0 -2px;
		animation: ride 2s cubic-bezier(0.24, 0.28, 0.27, 1);
	}
	svg {
		margin-left: auto;
		width: 104px;
	}
	.motor {
		animation: purr 0.13s 15;
	}
	.wheel {
		animation: spin 2s cubic-bezier(0.24, 0.28, 0.27, 1);
	}
	@keyframes purr {
		50% {
			transform: translateY(1.8px);
		}
	}
	@keyframes signal {
		to {
			transform: scale(1.9);
			opacity: 0;
		}
	}
	@keyframes ride {
		from {
			transform: translateX(-100%);
		}
		88% {
			transform: translateX(-0.4%) rotate(-0.2deg);
		}
	}
	@keyframes spin {
		to {
			transform: rotate(1800deg);
		}
	}
	@keyframes words {
		0%,
		63% {
			opacity: 0;
			transform: translateY(9px);
		}
	}
	@media (max-width: 750px) {
		.lot {
			aspect-ratio: 1.44;
		}
	}
</style>
