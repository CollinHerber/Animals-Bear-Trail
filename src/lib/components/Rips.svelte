<script lang="ts">
	// Each cut has its own ragged banks. Seeded geometry keeps the SSR frame identical.
	let { strike = 0 }: { strike?: number } = $props();
	function tear(seed: number) {
		function random() {
			seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
			return seed / 4294967296;
		}
		const side = (sign: number) =>
			Array.from({ length: 112 }, (_, i) => {
				const t = (i + 1) / 113,
					w = Math.pow(Math.sin(Math.PI * t * 0.7), 1.8) * 15;
				const nick = (random() - 0.5) * 5;
				return (
					(sign * (w + nick) * Math.min(1, 10 * t) - t * t * 16).toFixed(1) +
					',' +
					Math.round(418 * t + (random() - 0.5) * 10)
				);
			});
		return 'M0 0L' + side(-1).join(' ') + ' -13 430 ' + side(1).reverse().join(' ') + 'Z';
	}
	const slits = [tear(83), tear(14), tear(52), tear(9)];
</script>

<svg class="rake" viewBox="0 0 330 600" preserveAspectRatio="none" aria-hidden="true">
	<defs>
		<linearGradient id="blood" x1="0" y1="0" x2="1" y2="0">
			<stop stop-color="#190d09" /><stop offset=".29" stop-color="#571008" /><stop
				offset=".69"
				stop-color="#a52815"
			/><stop offset="1" stop-color="#3b0e08" />
		</linearGradient>
	</defs>
	{#key strike}
		{#each slits as slit, i}
			<g
				transform={'translate(' +
					[211, 260, 298, 332][i] +
					' ' +
					[42, 19, 48, 113][i] +
					') skewX(-22) scale(' +
					[0.88, 1, 1, 0.85][i] +
					' ' +
					[0.9, 1, 1, 0.91][i] +
					')'}
			>
				<g class={['cut', { run: strike > 0 }]} style={'--lag:' + i * 45 + 'ms'}>
					<path d={slit} stroke="#ffe3a9" stroke-width="7" stroke-linejoin="bevel" fill="#190e09" />
					<path d={slit} fill="url(#blood)" stroke="#280e06" stroke-width="2" />
					<path d="M-18 313L-27 364L-20 342L-29 394L-11 376L-2 233L-14 337Z" fill="#220f07" opacity=".66" />
				</g>
				<g class={{ talon: strike > 0 }} style={'--lag:' + i * 45 + 'ms'}>
					<path
						d="M-26 421Q-15 379 1 393Q20 417 2 454Q-8 488 4 522Q-34 490 -26 421Z"
						fill="#120f0c"
						stroke="#ecc681"
						stroke-width="3"
					/>
					<path d="M-22 449Q-25 391 -3 400Q-16 401 -22 449" fill="#e6bf81" />
				</g>
			</g>
		{/each}
	{/key}
</svg>

<style>
	.rake {
		width: 100%;
		height: 100%;
		overflow: visible;
		pointer-events: none;
	}
	.run {
		transform-box: fill-box;
		animation: rake 0.51s cubic-bezier(0.3, 0.06, 0.22, 1) var(--lag) both;
	}
	.talon {
		animation: slash 0.51s cubic-bezier(0.3, 0.06, 0.22, 1) var(--lag) both;
	}
	@keyframes rake {
		0% {
			clip-path: inset(0 0 100% 0);
		}
		64%,
		100% {
			clip-path: inset(0);
		}
	}
	@keyframes slash {
		0% {
			transform: translate(15px, -438px) scaleX(0.1);
			opacity: 0;
		}
		9% {
			opacity: 1;
		}
		65% {
			transform: translate(-1px, 11px) scaleX(1.07);
		}
		82% {
			transform: translateY(-4px);
		}
		100% {
			transform: translateY(0);
		}
	}
</style>
