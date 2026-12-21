const test = require('node:test');
const assert = require('node:assert/strict');
const jwt = require('jsonwebtoken');

process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret';
process.env.JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';

const { signToken } = require('../src/utils/jwt');

test('signToken returns a verifiable token carrying the user id', () => {
  const token = signToken('user-1');
  const payload = jwt.verify(token, process.env.JWT_SECRET);
  assert.equal(payload.id, 'user-1');
});

test('a tampered token fails verification', () => {
  const token = signToken('user-1');
  assert.throws(() => jwt.verify(`${token}x`, process.env.JWT_SECRET));
});
