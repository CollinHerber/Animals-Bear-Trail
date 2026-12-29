<script lang="ts">
	// Slab lettering drawn on a 110-unit cap height grid. The two lines share punches.
	const type: Record<string, [number, string]> = {
		A: [
			72,
			'M0 110V100L5 97 21 0H52L67 97 72 100V110H37V100L42 98 40 82H26L24 98 30 100V110ZM28 69H39L34 24Z'
		],
		N: [72, 'M0 110V100L6 97V13L0 10V0H30L51 60V13L45 10V0H72V10L66 13V110H45L21 42V97L27 100V110Z'],
		I: [39, 'M0 0H39V10L32 13V97L39 100V110H0V100L7 97V13L0 10Z'],
		M: [
			90,
			'M0 0H35L45 56 55 0H90V10L84 13V97L90 100V110H54V100L60 97V35L46 110H34L20 35V97L26 100V110H0V100L6 97V13L0 10Z'
		],
		L: [58, 'M0 0H39V10L31 13V96H40L45 74H58V110H0V100L6 97V13L0 10Z'],
		'’': [21, 'M0 0H21V23L11 38H2L9 22H0Z'],
		S: [
			62,
			'M59 34H40L36 15Q35 11 29 12Q24 12 24 18V29Q24 34 29 37L50 53Q61 61 61 73V90Q61 110 39 110H20Q1 110 1 93V73H21L25 94Q26 99 31 98Q37 98 37 92V79Q37 74 32 71L12 56Q1 48 1 36V20Q1 0 22 0H42Q59 0 59 17Z'
		],
		B: [
			64,
			'M0 0H43Q62 0 62 18V36Q62 50 48 53Q63 55 63 70V91Q63 110 44 110H0V100L6 97V13L0 10ZM30 13V47H34Q39 47 39 41V19Q39 13 34 13ZM30 60V97H34Q39 97 39 91V66Q39 60 34 60Z'
		],
		E: [59, 'M0 0H58V32H45L41 14H30V47H36L39 39H49V69H39L36 61H30V96H41L46 76H59V110H0V100L6 97V13L0 10Z'],
		R: [
			68,
			'M0 0H44Q63 0 63 19V41Q63 54 51 58L63 97 68 100V110H41L31 63H30V97L35 100V110H0V100L6 97V13L0 10ZM30 13V50H34Q40 50 40 44V19Q40 13 34 13Z'
		],
		T: [66, 'M0 0H66V35H54L49 14H45V97L52 100V110H14V100L21 97V14H17L12 35H0Z'],
		' ': [21, '']
	};
	function line(word: string) {
		let x = 0;
		const letters = [...word].map((c) => {
			const [w, d] = type[c];
			const pos = x;
			x += w + 4;
			return { pos, d };
		});
		return { letters, width: x - 4 };
	}
	const lines = [line('ANIMAL’S'), line('BEAR TRAIL')];
</script>

<h1 aria-label="Animal’s Bear Trail">
	{#each lines as row}
		<svg aria-hidden="true" viewBox={'0 0 ' + row.width + ' 110'} fill="currentColor" fill-rule="evenodd">
			{#each row.letters as letter}
				{#if letter.d}<path transform={'translate(' + letter.pos + ')'} d={letter.d} />{/if}
			{/each}
		</svg>
	{/each}
</h1>

<style>
	h1 {
		position: relative;
		mask: url(/art/wear.png) center / 270px;
		transform: rotate(-3deg);
		margin: 4% auto 5.5%;
	}
	svg {
		display: block;
		width: 100%;
		color: var(--ink);
	}
	svg:first-child {
		color: var(--red);
		width: 88%;
		margin: 0 auto 1.8%;
	}
</style>
