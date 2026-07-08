import test from 'node:test';
import assert from 'node:assert/strict';
import { loginUser, registerUser, resetAuthState } from '../modules/auth/auth.service.js';

test('registerUser creates a user and token', () => {
  resetAuthState();

  const result = registerUser({
    name: 'Amina',
    email: 'amina@example.com',
    password: 'secret123',
    role: 'creator'
  });

  assert.equal(result.user.email, 'amina@example.com');
  assert.ok(result.token);
});

test('loginUser authenticates an existing user', () => {
  resetAuthState();
  registerUser({
    name: 'Kenny',
    email: 'kenny@example.com',
    password: 'pass123',
    role: 'viewer'
  });

  const result = loginUser({
    email: 'kenny@example.com',
    password: 'pass123'
  });

  assert.equal(result.user.email, 'kenny@example.com');
  assert.ok(result.token);
});
