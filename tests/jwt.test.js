const test = require('node:test');
const assert = require('node:assert/strict');

process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret';
process.env.JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';

const { signToken, verifyToken } = require('../src/utils/jwt');

test('signToken returns a token that verifyToken accepts', () => {
  const token = signToken({ id: 'user-1', role: 'student' });
  const payload = verifyToken(token);
  assert.equal(payload.id, 'user-1');
  assert.equal(payload.role, 'student');
});

test('verifyToken rejects a tampered token', () => {
  const token = signToken({ id: 'user-1' });
  assert.throws(() => verifyToken(`${token}x`));
});
