import test from 'node:test';
import assert from 'node:assert/strict';
import { toAuthViewModel } from '../../src/modules/auth/auth.view.js';

test('toAuthViewModel exposes safe auth data', () => {
  const viewModel = toAuthViewModel({
    user: {
      name: 'Ada',
      email: 'ada@example.com',
      role: 'creator',
      password: 'secret'
    },
    token: 'abc123'
  });

  assert.equal(viewModel.user.name, 'Ada');
  assert.equal(viewModel.user.email, 'ada@example.com');
  assert.equal(viewModel.user.role, 'creator');
  assert.equal(viewModel.user.password, undefined);
  assert.equal(viewModel.token, 'abc123');
});
