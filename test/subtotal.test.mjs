import assert from 'node:assert/strict';
import test from 'node:test';
import { subtotal } from '../src/math.mjs';

test('subtotal is a named function export', () => {
  assert.equal(typeof subtotal, 'function');
});

test('subtotal handles a regular purchase', () => {
  assert.equal(subtotal(3, 250), 750);
  assert.equal(subtotal(12, 199), 2388);
});

test('subtotal handles zero units', () => {
  assert.equal(subtotal(0, 199), 0);
});

test('subtotal handles zero price', () => {
  assert.equal(subtotal(5, 0), 0);
});

test('subtotal handles zero units and zero price', () => {
  assert.equal(subtotal(0, 0), 0);
});
