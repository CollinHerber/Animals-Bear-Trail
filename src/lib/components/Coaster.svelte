<script lang="ts">
	import Icon from './Icon.svelte';
	import { onMount } from 'svelte';
	let back = $state(false),
		enabled = $state(false);
	onMount(() => {
		enabled = true;
	});
</script>

<button
	disabled={!enabled}
	aria-label={back
		? 'Flip me back. Hats optional. Curds recommended.'
		: 'Flip me. Turn the Bear Trail coaster over'}
	aria-pressed={back}
	onclick={() => (back = !back)}
>
	<span class={['disc', { back }]}>
		<span class="side">
			<svg viewBox="0 0 200 200" aria-hidden="true">
				<defs
					><path id="arc" d="M26 103a74 74 0 0 1 148 0" /><path
						id="lower"
						d="M19 101a81 81 0 0 0 162 0"
					/></defs
				>
				<text
					><textPath href="#arc" startOffset="50%" text-anchor="middle">ANIMAL’S BEAR TRAIL</textPath></text
				>
				<text class="small"
					><textPath href="#lower" startOffset="50%" text-anchor="middle">★ MOUNTAIN, WI ★</textPath></text
				>
				<g fill="currentColor">
					{#each [28, 42, 55, 161, 176] as x}
						<path
							transform={'translate(' + x + ' ' + ((x % 9) * 3 + 44) + ')'}
							d="M0 0L-7 24L-4 22L-12 38L-7 36L-15 53H-2V65H2V53H15L7 36L12 38L4 22L7 24Z"
						/>
					{/each}
					<path d="M20 140H180L164 144H31ZM52 87H146V141H48Z" />
					<path
						fill="var(--red)"
						stroke="currentColor"
						stroke-width="3"
						d="M35 103L54 77H87V68H151V140H138V103Z"
					/>
					<path
						fill="none"
						stroke="var(--cream)"
						d="M91 78H149M91 82H149M91 86H149M91 90H149M91 94H149M91 98H149M43 98H83M50 91H83M54 84H83M39 105H144M44 109H130M47 133H97M41 138H98M50 104V139M81 104V139M101 105V140M132 105V140M105 140V114H119V140"
					/>
					<path d="M94 73H107V84H94ZM131 73H143V84H131Z" />
					<path fill="var(--cream)" stroke="currentColor" stroke-width="2" d="M146 81H173V115H146Z" />
					<path
						d="M148 99Q148 89 157 92Q162 89 165 94L171 97L168 100L164 99L162 105H159V100H155L152 105H149L150 99Z"
					/>
					<path stroke="currentColor" stroke-width="2" d="M149 87H170M149 110H170" />
				</g>
			</svg>
		</span>
		<span class="side other">
			<svg viewBox="0 0 130 102" fill="currentColor" aria-hidden="true">
				<circle cx="25" cy="53" r="18" /><circle cx="105" cy="53" r="18" />
				<rect x="21" y="26" width="88" height="75" rx="37" />
				<g fill="#ffeabe"
					><circle cx="47" cy="65" r="4" /><circle cx="83" cy="65" r="4" /><ellipse
						cx="65"
						cy="83"
						rx="21"
						ry="16"
					/></g
				>
				<path d="M56 76Q65 72 74 76L65 85Z" /><path
					d="M53 87Q60 93 65 84Q69 93 77 87"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				/>
				<path fill="var(--red)" d="M53 23Q36 0 58 9Q67 -8 73 11Q98 0 76 25Z" />
				<path
					d="M24 55Q26 14 65 14Q104 14 106 55Q65 43 24 55"
					stroke="currentColor"
					stroke-width="3"
					fill="#fff5d1"
				/>
				<circle cx="53" cy="30" r="4" /><circle cx="77" cy="30" r="4" /><path
					fill="#e68017"
					d="M51 41L65 34L79 41L65 52Z"
				/>
			</svg>
			Hats optional.<br />Curds recommended.
		</span>
	</span>
	{#if enabled}<span class="hint"><Icon name="flip" />Flip me</span>{/if}
</button>

<style>
	button {
		width: 190px;
		justify-self: center;
		perspective: 690px;
		display: block;
		position: relative;
		padding-bottom: 32px;
		margin-inline: auto;
	}
	button:disabled {
		cursor: default;
	}
	.disc,
	.side {
		display: grid;
		place-items: center;
		aspect-ratio: 1;
		border-radius: 50%;
	}
	.disc {
		position: relative;
		transform-style: preserve-3d;
		transform: rotate(-9deg);
		transition: transform 0.58s cubic-bezier(0.25, 0.76, 0.28, 1.16);
	}
	.side {
		position: absolute;
		inset: 0;
		backface-visibility: hidden;
		background: var(--paper-bg);
		background-blend-mode: normal;
		color: var(--ink);
		box-shadow:
			0 5px #916639,
			0 13px 20px #07050388;
		border: 4px solid #edcf92;
		outline: 3px double var(--red);
		outline-offset: -8px;
	}
	.other {
		transform: rotateY(180deg);
		text-transform: uppercase;
		font: 700 13.5px/1.25 var(--display);
		align-content: center;
		gap: 5px;
	}
	svg {
		width: 97%;
	}
	.other svg {
		width: 58%;
	}
	text {
		fill: var(--red);
		font: 700 18px var(--display);
		letter-spacing: 1.2px;
	}
	.small {
		font-size: 15px;
		letter-spacing: 2px;
	}
	.disc.back {
		transform: rotate(6deg) rotateY(180deg);
	}
	button:hover .disc:not(.back) {
		transform: rotate(-2deg) rotateY(-15deg);
	}
	.hint {
		position: absolute;
		bottom: 0;
		left: 0;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 7px;
		font: 600 0.83rem var(--display);
		text-transform: uppercase;
		letter-spacing: 0.13em;
		color: var(--gold);
	}
	.hint :global(svg) {
		width: 16px;
	}
</style>
