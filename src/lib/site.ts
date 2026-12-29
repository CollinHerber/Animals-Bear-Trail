export const business = {
	name: "Animal's Bear Trail Bar",
	shortName: "Animal's Bear Trail",
	phone: '(715) 276-6698',
	phoneHref: 'tel:+17152766698',
	address: '16895 State Highway 64',
	cityState: 'Mountain, WI 54149',
	facebook: 'https://www.facebook.com/AnimalsBearTrail/',
	maps: 'https://www.google.com/maps/search/?api=1&query=Animal%27s+Bear+Trail+16895+State+Highway+64+Mountain+WI+54149'
};

export const menu = [
	{
		title: 'Baskets & bites',
		items: [
			'Wisconsin cheese curds',
			'Homemade fries & chips',
			'Onion rings',
			'Mushrooms',
			'Jalapeño poppers',
			'Mini tacos',
			'Wings'
		]
	},
	{ title: 'Burgers & sandwiches', items: ['Burgers', 'French dip', 'Hot sandwiches'] }
];

export const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
// Minutes from the service day's midnight. 26:00 is 2 AM the next day.
const closes = [null, null, 22 * 60 + 30, 22 * 60, 26 * 60, 26 * 60, 22 * 60];
const opening = 11 * 60;
const kitchenClose = 20 * 60;
function time(minutes: number) {
	const hour = Math.floor(minutes / 60) % 24;
	return (
		(hour % 12 || 12) +
		(minutes % 60 ? ':' + String(minutes % 60).padStart(2, '0') : '') +
		(hour >= 12 ? ' PM' : ' AM')
	);
}
export const kitchenTime = time(kitchenClose);
export const hours = days.map((day, i) => ({
	day,
	hours: closes[i] ? time(opening) + ' – ' + time(closes[i]) : 'Closed'
}));

const clock = new Intl.DateTimeFormat('en-US', {
	timeZone: 'America/Chicago',
	weekday: 'long',
	hourCycle: 'h23',
	hour: '2-digit',
	minute: '2-digit'
});
export function schedule(at: Date) {
	const local = Object.fromEntries(clock.formatToParts(at).map((part) => [part.type, part.value]));
	const today = days.indexOf(local.weekday);
	const previous = (today + 6) % 7;
	const minutes = Number(local.hour) * 60 + Number(local.minute);
	const overnight = (closes[previous] ?? 0) > minutes + 1440;
	const serviceDay = overnight ? previous : today;
	const end = closes[serviceDay];
	const open = overnight || (!!end && minutes >= opening && minutes < end);
	let next = today;
	if (!end || minutes >= end) {
		do {
			next = (next + 1) % 7;
		} while (closes[next] === null && next !== today);
	}
	return {
		today,
		serviceDay,
		bar:
			open && end
				? 'Bar until ' + time(end)
				: next === today
					? 'Bar opens at ' + time(opening)
					: 'Closed · Opens ' + days[next].slice(0, 3) + ' ' + time(opening).replace(' ', '\u00a0'),
		kitchen: !end || overnight || minutes >= kitchenClose ? 'Kitchen closed' : 'Kitchen until ' + kitchenTime
	};
}
