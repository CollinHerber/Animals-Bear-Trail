<script lang="ts">
	const paths = {
		map: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
		phone: 'M7 3H4Q2 3 3 8Q6 19 17 21Q21 22 21 19V16L16 14L14 16Q10 14 8 10L10 8Z',
		menu: 'M3 2v6q0 3 3 3t3-3V2M6 2v20M20 22V2Q14 6 15 13H20',
		arrow: 'M3 12h17M13 5l7 7-7 7',
		clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',
		nav: 'M2 5h20M2 12h20M2 19h20',
		close: 'M4 4l16 16M4 20L20 4',
		beer: 'M3 7h13v14H3zM16 9h3q3 0 2 4l-1 3q-1 1-4 1M7 11v6M12 11v6M3 7Q0 1 6 3Q10 0 12 3Q18 2 16 7',
		down: 'M5 9l7 7 7-7',
		plus: 'M4 12h16M12 4v16',
		flip: 'M2 10A10 10 0 0 1 19 5l2 3M21 2v6h-6M22 14A10 10 0 0 1 5 19l-2-3M3 22v-6h6'
	};
	let { name }: { name: keyof typeof paths } = $props();
</script>

<svg
	width="22"
	height="22"
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"><path d={paths[name]} /></svg
>
