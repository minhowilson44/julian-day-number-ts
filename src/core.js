const MS_PER_DAY = 86400000;
const UNIX_EPOCH_JDN = 2440587.5;

/**
 * Converts a JavaScript Date to a Julian Day Number.
 *
 * Julian Day Numbers change at noon UTC, so the fractional part is computed
 * from the milliseconds since the Unix epoch relative to noon. This follows
 * the standard astronomical convention where JDN 0.0 is noon on -4712-01-01
 * (Julian calendar).
 *
 * @param {Date} date - The JavaScript Date object to convert.
 * @returns {number} The Julian Day Number as a floating-point value.
 * @throws {TypeError} If the argument is not a valid Date object.
 */
export function dateToJdn(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new TypeError('Expected a valid Date object');
  }
  const ms = date.getTime();
  return (ms / MS_PER_DAY) + UNIX_EPOCH_JDN;
}

/**
 * Converts a Julian Day Number to a JavaScript Date.
 *
 * The inverse of {@link dateToJdn}. Because JavaScript Dates have millisecond
 * precision and JDN is a floating-point number, the result is rounded to the
 * nearest millisecond.
 *
 * @param {number} jdn - The Julian Day Number to convert.
 * @returns {Date} A JavaScript Date object representing the same instant.
 * @throws {TypeError} If the argument is not a finite number.
 */
export function jdnToDate(jdn) {
  if (typeof jdn !== 'number' || !Number.isFinite(jdn)) {
    throw new TypeError('Expected a finite number');
  }
  const ms = Math.round((jdn - UNIX_EPOCH_JDN) * MS_PER_DAY);
  return new Date(ms);
}
