// Run with node --experimental-strip-types --test tests/hours.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { schedule } from '../src/lib/site.ts';

function at(iso) {
	return schedule(new Date(iso));
}

test('Friday service continues until 2 AM Saturday in Mountain', () => {
	const late = at('2026-07-11T06:00Z');
	assert.equal(late.today, 5);
	assert.equal(late.serviceDay, 4);
	assert.equal(late.bar, 'Bar until 2 AM');
	assert.equal(late.kitchen, 'Kitchen closed');
	const closed = at('2026-07-11T07:00Z');
	assert.equal(closed.serviceDay, 5);
	assert.equal(closed.bar, 'Bar opens at 11 AM');
});

test('the kitchen closes separately at 8 PM, including the Wednesday half hour', () => {
	assert.equal(at('2026-12-31T01:59Z').kitchen, 'Kitchen until 8 PM');
	const evening = at('2026-12-31T02:00Z');
	assert.equal(evening.kitchen, 'Kitchen closed');
	assert.equal(evening.bar, 'Bar until 10:30 PM');
	assert.match(at('2026-12-31T04:30Z').bar, /Opens Thu/);
});

test('Monday cannot advertise food or bar service', () => {
	const closed = at('2026-12-28T20:00Z');
	assert.equal(closed.kitchen, 'Kitchen closed');
	assert.match(closed.bar, /Closed .*Opens Wed/);
});

test('spring skip and both fall 1 AM hours use local wall time', () => {
	assert.equal(at('2026-03-08T07:59Z').serviceDay, 5);
	assert.equal(at('2026-03-08T08:00Z').serviceDay, 6);
	assert.equal(at('2026-11-01T06:30Z').serviceDay, 5);
	assert.equal(at('2026-11-01T07:30Z').serviceDay, 5);
	assert.equal(at('2026-11-01T08:00Z').serviceDay, 6);
});
