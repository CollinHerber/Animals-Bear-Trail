<script lang="ts">
	import { onMount } from 'svelte';
	import Photo from './Photo.svelte';
	import Icon from './Icon.svelte';
	import Rips from './Rips.svelte';
	import Wordmark from './Wordmark.svelte';
	import Claw from './Claw.svelte';
	import { business } from '#lib/site.ts';
	const scenes = ['bar-interior', 'backwoods-bar', 'trail-rides', 'bear-trail-exterior'] as const;
	const focalPoints = ['22% 50%', '55% 47%', '53% 40%', '42% 43%'];
	const descriptions = ['Inside the bar', 'Behind the bar', 'The parking lot', 'Along Highway 64'];
	let scene = $state(0),
		incoming = $state<number>(),
		strike = $state(0),
		tearing = $state(false);
	let interactive = $state(false);
	let pointer: number | undefined;
	let marks = $state<{ x: number; y: number }[]>([]);
	let dragged = false;
	function start(e: PointerEvent) {
		if (!e.isPrimary || e.button !== 0 || incoming !== undefined) return;
		dragged = false;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		pointer = e.pointerId;
		(e.currentTarget as HTMLButtonElement).setPointerCapture(pointer);
		marks = [];
		draw(e);
	}
	function draw(e: PointerEvent) {
		if (e.pointerId !== pointer) return;
		const rect = (e.currentTarget as HTMLButtonElement).getBoundingClientRect();
		const x = e.clientX - rect.left,
			y = e.clientY - rect.top;
		const prev = marks.at(-1);
		if (prev && Math.hypot(x - prev.x, y - prev.y) < 5) return;
		if (marks.length && Math.hypot(x - marks[0].x, y - marks[0].y) > 22) dragged = true;
		marks.push({ x, y });
		if (marks.length > 60) marks.shift();
	}
	function release(e: PointerEvent) {
		if (e.pointerId !== pointer) return;
		pointer = undefined;
		if (dragged && e.type === 'pointerup') rip();
		marks = [];
	}
	// Four tapering gouges follow a swipe. Use button activation for a tap or keyboard.
	function gouge(index: number) {
		const offset = (index - 1.5) * 14;
		const edge = (side: number) =>
			marks.map(({ x, y }, i) => {
				const width = side * (1 + ((i * 17) % 7) * 0.32) * Math.sin((Math.PI * i) / marks.length);
				return (x + offset * 0.57 + width).toFixed(1) + ',' + (y + offset + width).toFixed(1);
			});
		return edge(1).concat(edge(-1).reverse()).join(' ');
	}
	let timer: ReturnType<typeof setTimeout>;
	onMount(() => {
		interactive = true;
		try {
			if (!sessionStorage.getItem('bear-trail-rip')) {
				sessionStorage.setItem('bear-trail-rip', '1');
				if (!matchMedia('(prefers-reduced-motion: reduce)').matches) strike++;
			}
		} catch {
			/* Static artwork when storage is unavailable. */
		}
		return () => clearTimeout(timer);
	});
	function finish() {
		if (incoming !== undefined) scene = incoming;
		incoming = undefined;
		tearing = false;
	}
	function reveal() {
		if (incoming === undefined || tearing) return;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
			finish();
			return;
		}
		strike++;
		tearing = true;
		timer = setTimeout(finish, 890);
	}
	function rip() {
		if (incoming !== undefined) return;
		incoming = (scene + 1) % scenes.length;
		timer = setTimeout(() => {
			incoming = undefined;
		}, 12000);
	}
	function ready() {
		if (!tearing) {
			clearTimeout(timer);
			reveal();
		}
	}
	// Irregular cut along the paper edge at desktop widths.
	const edge = Array.from({ length: 240 }, (_, i) => {
		const y = i / 239;
		const noise =
			0.23 * Math.sin(i * 8.3) +
			0.24 * Math.sin(i * 2.2) +
			0.22 * Math.cos(i * 15.33) +
			0.5 * Math.sin(i * 0.23);
		return (99 - 26 * y + noise).toFixed(2) + '% ' + (y * 100).toFixed(2) + '%';
	}).join(',');
</script>

<section class="hero" aria-label="Welcome">
	<div class={['room', { slicing: tearing }]}>
		<div class="still" style={'--focus:' + focalPoints[scene]}>
			<Photo name={scenes[scene]} priority sizes="(max-width: 750px) 100vw, 66vw" />
		</div>
		{#if incoming !== undefined}
			<div class={['next', { tearing }]} style={'--focus:' + focalPoints[incoming]}>
				<Photo name={scenes[incoming]} priority decorative sizes="(max-width: 750px) 100vw, 66vw" {ready} />
			</div>
		{/if}
		<span class="sr-only" aria-live="polite">{descriptions[scene]}</span>
	</div>
	<div
		class={['seam', { unfold: strike === 1 }]}
		style:--edge={'polygon(0 0,' + edge + ',0 100%)'}
		aria-hidden="true"
	>
		<div class="back"></div>
		<div class="stock"></div>
	</div>
	<div class="trees"></div>
	<div class="rips"><Rips {strike} /></div>
	<div class="sign">
		<p class="kicker"><span>Mountain, Wisconsin</span></p>
		<Wordmark />
		<p class="grill">Bar &amp; Grill</p>
		<p class="welcome">Good trails. Cold drinks. No pretense.</p>
		<div class="actions" id="main-actions">
			<a class="btn" href="/menu"><Icon name="menu" /> See the menu</a>
			<a class="btn secondary" href={business.maps}><Icon name="map" /> Get directions</a>
		</div>
	</div>
	{#if interactive}
		<button
			class="photo-action"
			aria-label="Rip again. Swipe or tap to reveal the next photo"
			aria-busy={incoming !== undefined}
			onpointerdown={start}
			onpointermove={draw}
			onpointerup={release}
			onpointercancel={release}
			onclick={(e) => {
				if (!dragged || !e.detail) rip();
				dragged = false;
			}}
		>
			{#if marks.length > 2}
				<svg class="scratches" aria-hidden="true">
					{#each [0, 1, 2, 3] as finger}
						<polygon
							points={gouge(finger)}
							fill="#711509"
							stroke="#ffe5ab"
							stroke-width="1.7"
							stroke-linejoin="round"
						/>
					{/each}
				</svg>
			{/if}
			<span class="rip"
				><Claw /><span>{incoming !== undefined && !tearing ? 'Loading…' : 'Rip again'}</span></span
			>
		</button>
	{/if}
</section>

<style>
	.hero {
		position: relative;
		isolation: isolate;
		overflow: hidden;
		display: flex;
		align-items: center;
		min-height: clamp(548px, 46vw, 780px);
		background: #482c17;
	}
	.seam,
	.room,
	.room > div,
	.trees,
	.rips {
		position: absolute;
		inset: 0;
		pointer-events: none;
	}
	.room {
		left: 43%;
	}
	.still,
	.next {
		background: #30241a;
	}
	.slicing .still {
		animation: shift 0.86s ease-out;
	}
	@keyframes shift {
		0% {
			transform: scale(1);
		}
		36% {
			transform: scale(1.033) translate(-0.65%, 0.9%);
			filter: brightness(0.78);
		}
		100% {
			transform: scale(1.06);
			filter: brightness(0.54);
		}
	}
	.room:after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(0deg, #190c0580, transparent 26%, transparent 92%, #190c0530);
	}
	.seam {
		width: 65%;
	}
	.stock,
	.back {
		position: absolute;
		inset: 0;
		clip-path: var(--edge);
	}
	.back {
		transform: translateX(1.3%);
		background: linear-gradient(95deg, #361108 50%, #8c2616), url(/art/ink.webp);
		background-blend-mode: screen;
	}
	.stock {
		background:
			radial-gradient(ellipse at 42% 41%, #ffefc6ce 14%, #f4ce87aa 71%, #b37e4399), url(/art/paper.webp);
		background-blend-mode: normal;
	}
	.trees {
		background: url('/art/pines.webp') bottom left/100% 100% no-repeat;
		width: 52%;
		top: 7%;
		mask-image: linear-gradient(90deg, black 80%, transparent 98%);
	}
	.rips {
		left: 44%;
		width: 24%;
		top: 0;
		bottom: 0;
	}
	.sign {
		position: relative;
		text-align: center;
		width: 39%;
		margin: 0 0 0 7.2%;
		padding: 3.9vw 0 6vw;
		max-width: 740px;
	}
	.kicker,
	.grill {
		display: flex;
		align-items: center;
		justify-content: center;
		text-transform: uppercase;
		font: 700 clamp(0.9rem, 1.28vw, 1.48rem) var(--display);
		letter-spacing: 0.2em;
		gap: 14px;
	}
	.kicker {
		color: var(--red);
		transform: rotate(-3deg);
	}
	.kicker:before,
	.kicker:after {
		content: '';
		height: 2px;
		width: 12%;
		background: currentColor;
	}
	.grill {
		font-size: clamp(1.15rem, 2vw, 2.2rem);
		color: var(--red);
		gap: 0.6em;
		margin-top: -1%;
		transform: rotate(-3deg);
	}
	.grill:before,
	.grill:after {
		content: '★';
		font-size: 0.73em;
	}
	.welcome {
		font-size: clamp(1rem, 1.44vw, 1.56rem);
		font-weight: 700;
		margin: 5% 0 4%;
	}
	.actions {
		justify-content: center;
		gap: 13px;
	}
	.photo-action {
		position: absolute;
		inset: 0 0 0 61%;
		touch-action: pan-y pinch-zoom;
		user-select: none;
		cursor: grab;
	}
	.photo-action:active {
		cursor: grabbing;
	}
	.photo-action:focus-visible {
		outline: none;
		box-shadow: none;
	}
	.photo-action:focus-visible .rip {
		outline: 3px solid white;
		outline-offset: 4px;
	}
	.scratches {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		overflow: visible;
		pointer-events: none;
		filter: drop-shadow(1px 2px 2px #1a0c05);
	}
	.rip {
		position: absolute;
		bottom: 5%;
		right: 9%;
		display: flex;
		align-items: center;
		gap: 9px;
		font: 600 0.9rem var(--display);
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--cream);
		min-height: 46px;
		padding: 0 16px;
		background: #19130ee6;
		border: 1px solid #ffe6b487;
		transform: rotate(-3deg);
		transition:
			transform 0.2s,
			background 0.2s;
	}
	.rip :global(svg) {
		width: 27px;
		height: 32px;
		color: var(--gold);
	}
	.photo-action:hover .rip,
	.photo-action:focus-visible .rip {
		transform: rotate(0) scale(1.06);
		background: var(--red);
	}
	.unfold {
		animation: curl 0.65s both;
		transform-origin: left center;
	}
	@keyframes curl {
		0%,
		18% {
			transform: scaleX(1.045);
		}
		70% {
			transform: scaleX(0.995);
		}
		100% {
			transform: scaleX(1);
		}
	}
	.next {
		visibility: hidden;
	}
	.tearing {
		visibility: visible;
		animation: open 0.86s cubic-bezier(0.42, 0, 0.17, 1) both;
	}
	/* Four oblique cuts split into strips, then expand to the photo boundary. */
	@keyframes open {
		0% {
			clip-path: polygon(
				35% 0,
				35% 0,
				35% 0,
				35% 0,
				58% 0,
				58% 0,
				58% 0,
				58% 0,
				81% 0,
				81% 0,
				81% 0,
				81% 0,
				104% 0,
				104% 0,
				104% 0,
				104% 0
			);
		}
		32% {
			clip-path: polygon(
				34% 0,
				-9% 100%,
				-3% 100%,
				36% 0,
				57% 0,
				18% 92%,
				23% 92%,
				59% 0,
				80% 0,
				52% 72%,
				56% 72%,
				82% 0,
				103% 0,
				83% 53%,
				85% 53%,
				105% 0
			);
		}
		54% {
			clip-path: polygon(
				30% 0,
				-16% 103%,
				2% 103%,
				40% 0,
				54% 0,
				9% 103%,
				23% 103%,
				63% 0,
				77% 0,
				33% 103%,
				46% 103%,
				86% 0,
				99% 0,
				56% 103%,
				69% 103%,
				109% 0
			);
		}
		100% {
			clip-path: polygon(
				-2% 0,
				-30% 110%,
				3% 110%,
				42% 0,
				42% 0,
				3% 110%,
				34% 110%,
				74% 0,
				74% 0,
				34% 110%,
				63% 110%,
				102% 0,
				102% 0,
				63% 110%,
				110% 110%,
				150% 0
			);
		}
	}
	@media (max-width: 1060px) and (min-width: 751px) {
		.sign {
			margin-left: 5%;
			width: 42%;
		}
		.actions {
			gap: 7px;
		}
		.actions :global(.btn) {
			font-size: 0.82rem;
			padding: 0 10px;
		}
		.rips {
			left: 45%;
		}
	}
	@media (max-width: 750px) {
		.hero {
			display: block;
			min-height: 0;
			padding-bottom: clamp(182px, 51vw, 295px);
		}
		.sign {
			margin: auto;
			padding: 34px 0 14px;
			width: min(92%, 455px);
		}
		.sign :global(h1) {
			max-width: 94%;
		}
		.room {
			inset: auto 0 0;
			height: calc(clamp(182px, 51vw, 295px) + 32px);
		}
		.seam {
			width: 100%;
			bottom: calc(clamp(182px, 51vw, 295px) + 25px);
			background: var(--paper-bg);
			background-blend-mode: normal;
		}
		.stock,
		.back {
			display: none;
		}
		.seam:after,
		.seam:before {
			content: '';
			position: absolute;
			left: -1%;
			top: calc(100% - 1px);
			width: 102%;
			height: 80px;
			clip-path: polygon(
				0 0,
				100% 0,
				100% 22%,
				96% 21%,
				95% 24%,
				91% 25%,
				89% 24%,
				84% 29%,
				82% 27%,
				71% 37%,
				73% 33%,
				65% 40%,
				61% 38%,
				59% 41%,
				51% 45%,
				48% 44%,
				44% 48%,
				39% 47%,
				38% 52%,
				31% 53%,
				27% 55%,
				21% 54%,
				14% 60%,
				12% 58%,
				9% 62%,
				3% 65%,
				0 63%
			);
			background: var(--red);
			transform: translateY(6px);
		}
		.seam:after {
			background: var(--paper-bg);
			background-blend-mode: normal;
			transform: none;
		}
		.rips {
			left: 40%;
			top: auto;
			bottom: calc(clamp(182px, 51vw, 295px) - 71px);
			width: 26%;
			height: 91px;
			transform: scaleX(1.4) rotate(34deg);
		}
		.trees {
			width: 100%;
			top: 3%;
			bottom: calc(clamp(182px, 51vw, 295px) + 23px);
			mask-image: linear-gradient(0deg, transparent, #000 20%);
			opacity: 0.26;
		}
		.welcome {
			margin: 14px 0;
		}
		.actions {
			gap: 9px;
			padding-bottom: 12px;
		}
		.actions :global(.btn) {
			font-size: 0.86rem;
			padding: 0 12px;
			gap: 6px;
			min-height: 48px;
		}
		.photo-action {
			inset: auto 0 0;
			height: clamp(158px, 48vw, 264px);
		}
		.rip {
			bottom: 7%;
			right: 4%;
			min-height: 44px;
			font-size: 0.79rem;
			padding: 0 12px;
		}
	}
	@media (max-width: 360px) {
		.actions :global(.btn) {
			padding: 0 7px;
			font-size: 0.78rem;
		}
		.kicker {
			font-size: 0.75rem;
		}
		.welcome {
			font-size: 0.92rem;
		}
	}
</style>
