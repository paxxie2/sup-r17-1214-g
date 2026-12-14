import assert from 'node:assert/strict';
import test from 'node:test';
import { netAmount } from '../src/math.mjs';

const MAX_SAFE = Number.MAX_SAFE_INTEGER;

// Exact reference calculation, independent of the implementation.
const referenceDifference = (charged, refunded) =>
  Number(BigInt(charged) - BigInt(refunded));

test('netAmount returns a positive balance when charges exceed refunds', () => {
  assert.equal(netAmount(2500, 800), 1700);
  assert.equal(netAmount(1, 0), 1);
  assert.equal(netAmount(MAX_SAFE - 1, 1), referenceDifference(MAX_SAFE - 1, 1));
});

test('netAmount returns zero when charges equal refunds', () => {
  assert.equal(netAmount(0, 0), 0);
  assert.equal(netAmount(1999, 1999), 0);
  assert.equal(netAmount(MAX_SAFE, MAX_SAFE), 0);
});

test('netAmount returns a negative balance when refunds exceed charges', () => {
  assert.equal(netAmount(800, 2500), -1700);
  assert.equal(netAmount(0, 1), -1);
  assert.equal(
    netAmount(-MAX_SAFE + 1, 1),
    referenceDifference(-MAX_SAFE + 1, 1),
  );
});

test('netAmount stays exact and safe at the integer boundary', () => {
  const atUpperEdge = netAmount(MAX_SAFE - 1, 1);
  const atLowerEdge = netAmount(-MAX_SAFE + 1, 1);

  assert.equal(atUpperEdge, referenceDifference(MAX_SAFE - 1, 1));
  assert.equal(atLowerEdge, referenceDifference(-MAX_SAFE + 1, 1));
  assert.equal(typeof atUpperEdge, 'number');
  assert.equal(typeof atLowerEdge, 'number');
  assert.equal(Number.isSafeInteger(atUpperEdge), true);
  assert.equal(Number.isSafeInteger(atLowerEdge), true);
});
