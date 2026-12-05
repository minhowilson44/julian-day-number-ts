# julian-day-number-ts

Converts between JavaScript `Date` objects and Julian Day Numbers used in astronomy and chronology.

```js
import { dateToJdn, jdnToDate } from './src/index.js';

const jdn = dateToJdn(new Date('2000-01-01T12:00:00.000Z'));
console.log(jdn); // 2451545

const date = jdnToDate(2451545);
console.log(date.toISOString()); // '2000-01-01T12:00:00.000Z'
```

## Why this exists

JavaScript's `Date` is a Unix-epoch-based object with millisecond precision, while Julian Day Numbers are astronomical day counts that change at noon UTC. Converting between them requires a fixed offset and a clear convention about where the day boundary falls. This library fixes the boundary at noon UTC, matching the standard astronomical definition, and exposes two small functions rather than a class or a configuration object. The trade-off is that it does not support calendar reforms (Julian vs Gregorian) or leap-second smearing; it is a direct linear conversion for the proleptic Gregorian calendar that `Date` already implements.

## Edge case

`dateToJdn` returns a floating-point number, and `jdnToDate` rounds to the nearest millisecond. A JDN that falls exactly halfway between two milliseconds will round according to `Math.round`, which rounds half up. If you need exact integer JDN values, round the result yourself.

## API

### `dateToJdn(date)`

- `date`: a valid `Date` object.
- Returns: the Julian Day Number as a `number`.
- Throws `TypeError` if `date` is not a `Date` or is invalid (`NaN` time).

### `jdnToDate(jdn)`

- `jdn`: a finite `number`.
- Returns: a `Date` object.
- Throws `TypeError` if `jdn` is not a finite number.
