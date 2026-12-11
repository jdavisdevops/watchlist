import assert from 'node:assert/strict';
import { ignoreNotFound, isNotFound } from '../lib/yahooErrors';

const http404 = Object.assign(new Error('Not Found'), { name: 'HTTPError', code: 404 });
const rateLimit = Object.assign(new Error('Too Many Requests'), { name: 'HTTPError', code: 429 });

assert.equal(isNotFound(http404), true);
assert.equal(isNotFound(new Error('Quote not found for ticker symbol: ZZZZ')), true);
assert.equal(isNotFound(new Error('No fundamentals data found for symbol: ZZZZ')), true);
assert.equal(isNotFound(rateLimit), false);
assert.equal(isNotFound(new TypeError("Cannot read properties of undefined (reading 'x')")), false);

assert.doesNotThrow(() => ignoreNotFound(http404));
assert.throws(() => ignoreNotFound(rateLimit), rateLimit);

console.log('yahoo-errors: ok');
