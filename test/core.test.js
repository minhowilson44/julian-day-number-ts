import test from 'node:test';
import assert from 'node:assert/strict';
import { dateToJdn, jdnToDate } from '../src/index.js';

test('dateToJdn converts the Unix epoch to the correct JDN', () => {
  const date = new Date('1970-01-01T00:00:00.000Z');
  assert.equal(dateToJdn(date), 2440587.5);
});

test('dateToJdn returns a JDN that changes at noon UTC', () => {
  const beforeNoon = new Date('2000-01-01T11:59:59.999Z');
  const afterNoon = new Date('2000-01-01T12:00:00.000Z');
  assert.ok(dateToJdn(afterNoon) - dateToJdn(beforeNoon) > 0);
  assert.equal(Math.floor(dateToJdn(afterNoon)), Math.floor(dateToJdn(beforeNoon)) + 1);
});

test('jdnToDate is the inverse of dateToJdn for a known instant', () => {
  const original = new Date('2024-02-29T12:34:56.789Z');
  const jdn = dateToJdn(original);
  const roundTrip = jdnToDate(jdn);
  assert.equal(roundTrip.getTime(), original.getTime());
});

test('jdnToDate handles the Unix epoch', () => {
  const date = jdnToDate(2440587.5);
  assert.equal(date.toISOString(), '1970-01-01T00:00:00.000Z');
});

test('dateToJdn rejects invalid dates', () => {
  assert.throws(() => dateToJdn(new Date(NaN)), TypeError);
  assert.throws(() => dateToJdn('not a date'), TypeError);
});

test('jdnToDate rejects non-finite numbers', () => {
  assert.throws(() => jdnToDate(NaN), TypeError);
  assert.throws(() => jdnToDate(Infinity), TypeError);
  assert.throws(() => jdnToDate('2440587.5'), TypeError);
});

test('dateToJdn handles dates before the Unix epoch', () => {
  const date = new Date('1900-01-01T00:00:00.000Z');
  const jdn = dateToJdn(date);
  assert.equal(jdnToDate(jdn).getTime(), date.getTime());
  assert.ok(jdn < 2440587.5);
});

test('jdnToDate handles fractional JDN values', () => {
  const date = jdnToDate(2440587.5 + 0.25);
  assert.equal(date.toISOString(), '1970-01-01T06:00:00.000Z');
});

test('dateToJdn preserves millisecond precision', () => {
  const date = new Date('2020-06-15T18:30:45.123Z');
  const jdn = dateToJdn(date);
  assert.equal(jdnToDate(jdn).getTime(), date.getTime());
});

test('jdnToDate rounds to the nearest millisecond', () => {
  const jdn = 2440587.5 + (1 / 86400000) * 0.4;
  const date = jdnToDate(jdn);
  assert.equal(date.getTime(), 0);
});
